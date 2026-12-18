#!/usr/bin/env python3
"""
Procedural Anatomical Human Skull + Ornate Gothic Royal Crown GLB Synthesizer
Generates:
  1. public/assets/models/anatomical-skull.glb
     - skull_cranium  (anatomical braincase, brow, deep sockets, nasal septum, cheekbones, zygomatic arches, maxilla)
     - skull_mandible (articulated lower jaw with rami, gonial angles, mental protuberance)
     - skull_teeth    (28 individual sculpted teeth along upper/lower horseshoe arches)
  2. public/assets/models/gothic-crown.glb
     - crown_gold_circlet    (tapered antique circlet with molded cornice rims & relief bands)
     - crown_gothic_arches   (8 irregular pointed gothic cathedral arches with spires & fleurons)
     - crown_crimson_gemstones (dark ruby bezel-set gemstones around circlet and cardinal peaks)

Pure NumPy + SciPy implementation writing standard glTF 2.0 binary (.glb) files
with verified outward vertex normals and region/occlusion vertex colors.
"""

from __future__ import annotations

import json
import math
import os
import struct
from typing import Dict, List, Tuple

import numpy as np
from scipy.ndimage import gaussian_filter


# ---------------------------------------------------------------------------
# Signed Distance Primitives (vectorized on 3D grid X, Y, Z)
# ---------------------------------------------------------------------------

def sd_ellipsoid(x: np.ndarray, y: np.ndarray, z: np.ndarray,
                 cx: float, cy: float, cz: float,
                 rx: float, ry: float, rz: float) -> np.ndarray:
    px = (x - cx) / rx
    py = (y - cy) / ry
    pz = (z - cz) / rz
    k0 = np.sqrt(px * px + py * py + pz * pz + 1e-12)
    k1 = np.sqrt((px / rx) ** 2 + (py / ry) ** 2 + (pz / rz) ** 2 + 1e-12)
    return k0 * (k0 - 1.0) / np.maximum(k1, 1e-6)


def sd_capsule(x: np.ndarray, y: np.ndarray, z: np.ndarray,
               ax: float, ay: float, az: float,
               bx: float, by: float, bz: float,
               r: float) -> np.ndarray:
    abx, aby, abz = bx - ax, by - ay, bz - az
    apx, apy, apz = x - ax, y - ay, z - az
    denom = abx * abx + aby * aby + abz * abz + 1e-12
    h = np.clip((apx * abx + apy * aby + apz * abz) / denom, 0.0, 1.0)
    dx = apx - abx * h
    dy = apy - aby * h
    dz = apz - abz * h
    return np.sqrt(dx * dx + dy * dy + dz * dz) - r


def sd_superellipse_cone(x: np.ndarray, y: np.ndarray, z: np.ndarray,
                         cx: float, cy: float, z_front: float, z_back: float,
                         rx_front: float, ry_front: float,
                         rx_back: float, ry_back: float,
                         power: float = 3.0) -> np.ndarray:
    """Bounded rounded-rectangular/teardrop funnel used for orbits & pyriform cavity."""
    t = np.clip((z_front - z) / max(z_front - z_back, 1e-5), 0.0, 1.0)
    rx = rx_front * (1.0 - t) + rx_back * t
    ry = ry_front * (1.0 - t) + ry_back * t
    nx = np.abs(x - cx) / np.maximum(rx, 1e-4)
    ny = np.abs(y - cy) / np.maximum(ry, 1e-4)
    radial = (nx ** power + ny ** power + 1e-12) ** (1.0 / power) - 1.0
    radial_dist = radial * np.minimum(rx, ry) * 0.72
    dz = np.maximum(z - z_front, z_back - z)
    return np.maximum(radial_dist, dz)


def smin(d1: np.ndarray, d2: np.ndarray, k: float) -> np.ndarray:
    h = np.clip(0.5 + 0.5 * (d2 - d1) / k, 0.0, 1.0)
    return d2 * (1.0 - h) + d1 * h - k * h * (1.0 - h)


def smax(d1: np.ndarray, d2: np.ndarray, k: float) -> np.ndarray:
    return -smin(-d1, -d2, k)


# ---------------------------------------------------------------------------
# Vectorized Surface Nets Iso-Surface Extractor + Taubin Smoother
# ---------------------------------------------------------------------------

def extract_surface_nets(field: np.ndarray, origin: np.ndarray, step: float,
                         taubin_iters: int = 3) -> Tuple[np.ndarray, np.ndarray, np.ndarray]:
    """
    Fast vectorized Surface Nets extraction from a sampled 3D scalar field (inside < 0).
    Produces smooth manifold triangles with normalized outward vertex normals.
    """
    nx, ny, nz = field.shape
    occ = field < 0.0

    # Active cells intersect the zero surface
    c000 = occ[:-1, :-1, :-1]
    c100 = occ[1:, :-1, :-1]
    c010 = occ[:-1, 1:, :-1]
    c110 = occ[1:, 1:, :-1]
    c001 = occ[:-1, :-1, 1:]
    c101 = occ[1:, :-1, 1:]
    c011 = occ[:-1, 1:, 1:]
    c111 = occ[1:, 1:, 1:]

    all_in = c000 & c100 & c010 & c110 & c001 & c101 & c011 & c111
    all_out = ~(c000 | c100 | c010 | c110 | c001 | c101 | c011 | c111)
    active = ~(all_in | all_out)

    ci, cj, ck = np.nonzero(active)
    if len(ci) == 0:
        raise ValueError("Empty iso-surface; check SDF signs")

    cell_to_v = np.full((nx - 1, ny - 1, nz - 1), -1, dtype=np.int32)
    cell_to_v[ci, cj, ck] = np.arange(len(ci), dtype=np.int32)

    # Interpolate edge zero crossings in each active cube for accurate smooth vertices
    corner_offsets = np.array([
        [0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0],
        [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1],
    ], dtype=np.float32)
    edges = [
        (0, 1), (2, 3), (4, 5), (6, 7),
        (0, 2), (1, 3), (4, 6), (5, 7),
        (0, 4), (1, 5), (2, 6), (3, 7),
    ]

    vals = np.stack([
        field[ci + dx, cj + dy, ck + dz] for dx, dy, dz in corner_offsets.astype(int)
    ], axis=1)

    v_sum = np.zeros((len(ci), 3), dtype=np.float64)
    v_cnt = np.zeros(len(ci), dtype=np.float64)
    for e0, e1 in edges:
        f0 = vals[:, e0]
        f1 = vals[:, e1]
        cross = (f0 < 0.0) != (f1 < 0.0)
        if not np.any(cross):
            continue
        f0c = f0[cross]
        f1c = f1[cross]
        denom = f0c - f1c
        safe = np.where(np.abs(denom) > 1e-9, denom, 1e-9)
        tc = np.clip(f0c / safe, 0.0, 1.0)
        p = corner_offsets[e0] * (1.0 - tc[:, None]) + corner_offsets[e1] * tc[:, None]
        v_sum[cross] += p
        v_cnt[cross] += 1.0

    local_pos = v_sum / np.maximum(v_cnt[:, None], 1.0)
    verts = origin + (np.stack([ci, cj, ck], axis=1) + local_pos) * step

    # Build oriented quads across sign-changing interior grid edges -> split to 2 tris each
    tris_list: List[np.ndarray] = []

    # 1. X-directed grid edges (j in 1..ny-2, k in 1..nz-2, i in 0..nx-2)
    fa = field[:-1, 1:-1, 1:-1]
    fb = field[1:, 1:-1, 1:-1]
    ch = (fa < 0.0) != (fb < 0.0)
    ei, ej, ek = np.nonzero(ch)
    ej += 1
    ek += 1
    v00 = cell_to_v[ei, ej - 1, ek - 1]
    v10 = cell_to_v[ei, ej, ek - 1]
    v11 = cell_to_v[ei, ej, ek]
    v01 = cell_to_v[ei, ej - 1, ek]
    valid = (v00 >= 0) & (v10 >= 0) & (v11 >= 0) & (v01 >= 0)
    ei, ej, ek = ei[valid], ej[valid], ek[valid]
    v00, v10, v11, v01 = v00[valid], v10[valid], v11[valid], v01[valid]
    flip = field[ei, ej, ek] >= 0.0  # True if + -> - (outward normal is -X)
    t1 = np.where(flip[:, None], np.stack([v00, v01, v11], 1), np.stack([v00, v10, v11], 1))
    t2 = np.where(flip[:, None], np.stack([v00, v11, v10], 1), np.stack([v00, v11, v01], 1))
    tris_list.extend([t1, t2])

    # 2. Y-directed grid edges (i in 1..nx-2, k in 1..nz-2, j in 0..ny-2)
    fa = field[1:-1, :-1, 1:-1]
    fb = field[1:-1, 1:, 1:-1]
    ch = (fa < 0.0) != (fb < 0.0)
    ei, ej, ek = np.nonzero(ch)
    ei += 1
    ek += 1
    v00 = cell_to_v[ei - 1, ej, ek - 1]
    v10 = cell_to_v[ei, ej, ek - 1]
    v11 = cell_to_v[ei, ej, ek]
    v01 = cell_to_v[ei - 1, ej, ek]
    valid = (v00 >= 0) & (v10 >= 0) & (v11 >= 0) & (v01 >= 0)
    ei, ej, ek = ei[valid], ej[valid], ek[valid]
    v00, v10, v11, v01 = v00[valid], v10[valid], v11[valid], v01[valid]
    flip = field[ei, ej, ek] < 0.0  # True if - -> + (outward normal is +Y)
    t1 = np.where(flip[:, None], np.stack([v00, v01, v11], 1), np.stack([v00, v10, v11], 1))
    t2 = np.where(flip[:, None], np.stack([v00, v11, v10], 1), np.stack([v00, v11, v01], 1))
    tris_list.extend([t1, t2])

    # 3. Z-directed grid edges (i in 1..nx-2, j in 1..ny-2, k in 0..nz-2)
    fa = field[1:-1, 1:-1, :-1]
    fb = field[1:-1, 1:-1, 1:]
    ch = (fa < 0.0) != (fb < 0.0)
    ei, ej, ek = np.nonzero(ch)
    ei += 1
    ej += 1
    v00 = cell_to_v[ei - 1, ej - 1, ek]
    v10 = cell_to_v[ei, ej - 1, ek]
    v11 = cell_to_v[ei, ej, ek]
    v01 = cell_to_v[ei - 1, ej, ek]
    valid = (v00 >= 0) & (v10 >= 0) & (v11 >= 0) & (v01 >= 0)
    ei, ej, ek = ei[valid], ej[valid], ek[valid]
    v00, v10, v11, v01 = v00[valid], v10[valid], v11[valid], v01[valid]
    flip = field[ei, ej, ek] >= 0.0  # True if + -> - (outward normal is -Z)
    t1 = np.where(flip[:, None], np.stack([v00, v01, v11], 1), np.stack([v00, v10, v11], 1))
    t2 = np.where(flip[:, None], np.stack([v00, v11, v10], 1), np.stack([v00, v11, v01], 1))
    tris_list.extend([t1, t2])

    faces = np.vstack(tris_list).astype(np.uint32)

    # Taubin volume-preserving smoothing removes staircasing without eroding cheekbones/brow
    for _ in range(taubin_iters):
        for lam in (0.45, -0.47):
            avg = np.zeros_like(verts)
            deg = np.zeros(len(verts), dtype=np.float64)
            for a, b in ((0, 1), (1, 2), (2, 0)):
                ia, ib = faces[:, a], faces[:, b]
                np.add.at(avg, ia, verts[ib])
                np.add.at(avg, ib, verts[ia])
                np.add.at(deg, ia, 1.0)
                np.add.at(deg, ib, 1.0)
            verts = verts + lam * (avg / np.maximum(deg[:, None], 1.0) - verts)

    normals = compute_vertex_normals(verts, faces)
    return verts.astype(np.float32), normals.astype(np.float32), faces.astype(np.uint32)


def compute_vertex_normals(verts: np.ndarray, faces: np.ndarray) -> np.ndarray:
    v0 = verts[faces[:, 0]]
    v1 = verts[faces[:, 1]]
    v2 = verts[faces[:, 2]]
    fn = np.cross(v1 - v0, v2 - v0)
    vn = np.zeros_like(verts, dtype=np.float64)
    np.add.at(vn, faces[:, 0], fn)
    np.add.at(vn, faces[:, 1], fn)
    np.add.at(vn, faces[:, 2], fn)
    lengths = np.linalg.norm(vn, axis=1, keepdims=True)
    return vn / np.maximum(lengths, 1e-8)


# ---------------------------------------------------------------------------
# 1. Anatomical Skull & Mandible SDF Definitions
# ---------------------------------------------------------------------------

def build_cranium_mesh() -> Tuple[np.ndarray, np.ndarray, np.ndarray, np.ndarray]:
    step = 0.0245
    origin = np.array([-0.92, -0.70, -1.08], dtype=np.float64)
    nx = int(np.ceil(1.84 / step))
    ny = int(np.ceil(1.76 / step))
    nz = int(np.ceil(1.94 / step))

    xs = origin[0] + np.arange(nx) * step
    ys = origin[1] + np.arange(ny) * step
    zs = origin[2] + np.arange(nz) * step
    X, Y, Z = np.meshgrid(xs, ys, zs, indexing="ij")

    # Neurocranium: wider posteriorly (parietal bosses) & subtle sagittal crown curve
    parietal_taper = 1.0 - 0.16 * np.clip((Z + 0.15) / 0.8, 0.0, 1.0)
    d = sd_ellipsoid(X / parietal_taper, Y, Z, 0.0, 0.34, -0.14, 0.67, 0.66, 0.80)

    # Sloped forehead & frontal eminences
    frontal = sd_ellipsoid(X, Y, Z, 0.0, 0.44, 0.25, 0.56, 0.46, 0.46)
    d = smin(d, frontal, 0.16)

    # Occipital bun & mastoid rear silhouette
    occipital = sd_ellipsoid(X, Y, Z, 0.0, 0.04, -0.52, 0.50, 0.38, 0.44)
    d = smin(d, occipital, 0.14)

    # Supraorbital brow ridge (pronounced ridge above eye sockets with glabella dip)
    for s in (-1.0, 1.0):
        brow = sd_capsule(X, Y, Z, s * 0.06, 0.31, 0.68, s * 0.43, 0.27, 0.57, 0.095)
        d = smin(d, brow, 0.07)
    glabella = sd_ellipsoid(X, Y, Z, 0.0, 0.28, 0.66, 0.12, 0.09, 0.12)
    d = smin(d, glabella, 0.06)

    # Prominent cheekbones (zygomatic malar prominences) + sleek sweeping zygomatic arches
    for s in (-1.0, 1.0):
        malar = sd_ellipsoid(X, Y, Z, s * 0.43, -0.02, 0.47, 0.165, 0.135, 0.165)
        d = smin(d, malar, 0.06)

        # Free-standing bony zygomatic arch tapering smoothly to temporal process
        arch = sd_capsule(X, Y, Z, s * 0.48, -0.04, 0.42, s * 0.56, -0.06, -0.04, 0.036)
        d = smin(d, arch, 0.055)

        # Mastoid process (distinct behind ear below arch)
        mastoid = sd_capsule(X, Y, Z, s * 0.49, -0.12, -0.20, s * 0.44, -0.34, -0.25, 0.088)
        d = smin(d, mastoid, 0.05)

        # Lateral & inferior orbital rim framing eye socket crisply
        lat_rim = sd_capsule(X, Y, Z, s * 0.44, 0.26, 0.54, s * 0.47, 0.02, 0.54, 0.058)
        inf_rim = sd_capsule(X, Y, Z, s * 0.44, -0.01, 0.54, s * 0.17, 0.01, 0.65, 0.052)
        d = smin(d, lat_rim, 0.042)
        d = smin(d, inf_rim, 0.042)

    # Nasal bridge spine projecting between eye sockets
    nasal_bridge = sd_capsule(X, Y, Z, 0.0, 0.25, 0.69, 0.0, 0.03, 0.74, 0.068)
    d = smin(d, nasal_bridge, 0.04)

    # Upper jaw (maxilla U-arch) sculpted anteriorly with canine eminence
    maxilla = sd_ellipsoid(X, Y, Z, 0.0, -0.26, 0.36, 0.36, 0.23, 0.34)
    d = smin(d, maxilla, 0.08)

    # Trim cranial base / palate cleanly above jaw space so underside is authentic
    d = smax(d, (-0.42 - Y) - 0.12 * np.exp(-((Z - 0.25) / 0.4) ** 2), 0.06)

    # --- ANATOMICAL HOLLOWS & CAVITIES ---
    # 1. Deep temporal fossae (narrow temple waist behind brow)
    for s in (-1.0, 1.0):
        temp_hollow = sd_ellipsoid(X, Y, Z, s * 0.67, 0.26, 0.24, 0.17, 0.26, 0.24)
        d = smax(d, -temp_hollow, 0.08)

        # Sub-zygomatic hollow under cheekbones & behind arch (creates free zygomatic bridge!)
        sub_zyg = sd_ellipsoid(X, Y, Z, s * 0.45, -0.18, 0.22, 0.14, 0.20, 0.24)
        d = smax(d, -sub_zyg, 0.04)

        # Cheek depression (canine fossa hollowing)
        cheek_hollow = sd_ellipsoid(X, Y, Z, s * 0.29, -0.20, 0.60, 0.13, 0.14, 0.13)
        d = smax(d, -cheek_hollow, 0.05)

    # 2. Deep dark ORBITAL EYE SOCKETS (rounded superellipse funnels tilting subtly out/down)
    for s in (-1.0, 1.0):
        tilt_y = Y - 0.02 + s * 0.08 * (X - s * 0.28)
        orbit = sd_superellipse_cone(
            X, tilt_y, Z,
            cx=s * 0.275, cy=0.125,
            z_front=0.82, z_back=0.14,
            rx_front=0.178, ry_front=0.158,
            rx_back=0.075, ry_back=0.065,
            power=3.2,
        )
        d = smax(d, -orbit, 0.022)

    # 3. Deep PYRIFORM NASAL CAVITY (teardrop opening wider at bottom, narrow at bridge)
    t_nose = np.clip((0.06 - Y) / 0.29, 0.0, 1.0)
    rx_nose = 0.045 + 0.082 * np.sin(t_nose * 0.85 * math.pi)
    nx_norm = np.abs(X) / np.maximum(rx_nose, 0.03)
    ny_nose = np.maximum(Y - 0.055, -0.245 - Y)
    nose_tunnel = np.maximum((nx_norm ** 2.4 - 1.0) * rx_nose, ny_nose)
    nose_bounded = np.maximum(nose_tunnel, np.maximum(Z - 0.85, 0.20 - Z))
    d = smax(d, -nose_bounded, 0.014)

    # Thin midline NASAL SEPTUM (vomer) deep inside dark nasal aperture!
    septum_d = np.maximum(np.abs(X) - 0.011,
                          np.maximum(np.maximum(Y - 0.02, -0.23 - Y), np.maximum(Z - 0.56, 0.22 - Z)))
    d = np.minimum(d, septum_d)

    # 4. Palate recess + Foramen magnum base concavity
    palate = sd_ellipsoid(X, Y, Z, 0.0, -0.45, 0.34, 0.23, 0.14, 0.23)
    d = smax(d, -palate, 0.025)
    foramen = sd_ellipsoid(X, Y, Z, 0.0, -0.42, -0.28, 0.17, 0.24, 0.20)
    d = smax(d, -foramen, 0.04)

    # Slight cranial suture micro-crevices (coronal & sagittal relief for organic patina)
    suture_sag = np.exp(-((X / 0.016) ** 2)) * np.clip((Y - 0.55) * 2.5, 0.0, 1.0)
    suture_cor = np.exp(-(((Z - 0.14 - 0.35 * (1.0 - Y)) / 0.018) ** 2)) * np.clip((Y - 0.30) * 2.0, 0.0, 1.0)
    d += 0.004 * (suture_sag + suture_cor)

    # Smooth SDF slightly before extraction to ensure zero voxel noise
    d = gaussian_filter(d, sigma=0.35)
    verts, normals, faces = extract_surface_nets(d, origin, step, taubin_iters=3)

    # Cavity & suture vertex shading (deep orbits & nasal hollow stay visibly darker ivory/charcoal)
    colors = np.ones((len(verts), 3), dtype=np.float32)
    ao = np.clip(0.58 + 0.42 * np.sum(verts * normals, axis=1) /
                 np.maximum(np.linalg.norm(verts, axis=1), 0.2), 0.25, 1.0)
    # Darken deep orbital interior & nasal recess
    in_orbit = ((np.abs(verts[:, 0]) - 0.275) ** 2 / 0.19 ** 2 +
                (verts[:, 1] - 0.125) ** 2 / 0.17 ** 2 < 1.15) & (verts[:, 2] < 0.62) & (verts[:, 2] > 0.10)
    in_nose = (np.abs(verts[:, 0]) < 0.14) & (verts[:, 1] < 0.06) & (verts[:, 1] > -0.26) & (verts[:, 2] < 0.68) & (verts[:, 2] > 0.16)
    cavity_dark = np.where(in_orbit | in_nose, 0.28, 1.0)
    shade = np.clip(ao * cavity_dark, 0.16, 1.0)
    # Warm aged bone base (#D5C5A5 normalized)
    base_rgb = np.array([0.835, 0.773, 0.647], dtype=np.float32)
    colors[:] = base_rgb * shade[:, None]
    return verts, normals, faces, colors


def build_mandible_mesh() -> Tuple[np.ndarray, np.ndarray, np.ndarray, np.ndarray]:
    step = 0.023
    origin = np.array([-0.68, -1.04, -0.32], dtype=np.float64)
    nx = int(np.ceil(1.36 / step))
    ny = int(np.ceil(1.06 / step))
    nz = int(np.ceil(1.08 / step))

    xs = origin[0] + np.arange(nx) * step
    ys = origin[1] + np.arange(ny) * step
    zs = origin[2] + np.arange(nz) * step
    X, Y, Z = np.meshgrid(xs, ys, zs, indexing="ij")

    # Sculpted horseshoe jawline + clean gonial angles + grounded mental protuberance (chin)
    # Kept strictly below the lower alveolar ridge so teeth never sit behind an upward chin bump
    chin = sd_capsule(X, Y, Z, -0.10, -0.84, 0.53, 0.10, -0.84, 0.53, 0.072)
    alveolar_front = sd_capsule(X, Y, Z, -0.11, -0.66, 0.50, 0.11, -0.66, 0.50, 0.068)
    symphysis = sd_capsule(X, Y, Z, 0.0, -0.83, 0.525, 0.0, -0.67, 0.495, 0.072)
    d = smin(smin(chin, alveolar_front, 0.05), symphysis, 0.045)

    for s in (-1.0, 1.0):
        # Mandibular body & upper alveolar shelf cradling lower teeth smoothly
        body = sd_capsule(X, Y, Z, s * 0.11, -0.82, 0.51, s * 0.44, -0.66, 0.08, 0.086)
        shelf = sd_capsule(X, Y, Z, s * 0.11, -0.64, 0.48, s * 0.31, -0.58, 0.16, 0.065)
        d = smin(d, smin(body, shelf, 0.045), 0.05)

        # Mandibular ramus ascending cleanly up to TMJ condyle behind maxilla
        ramus = sd_capsule(X, Y, Z, s * 0.44, -0.64, 0.07, s * 0.46, -0.15, -0.02, 0.076)
        d = smin(d, ramus, 0.04)

        # Coronoid anterior spike
        coronoid = sd_capsule(X, Y, Z, s * 0.44, -0.35, 0.13, s * 0.43, -0.13, 0.19, 0.044)
        d = smin(d, coronoid, 0.03)

    # Hollow inside tongue / oral cavity behind lower dental arch
    oral_hollow = sd_ellipsoid(X, Y, Z, 0.0, -0.62, 0.25, 0.26, 0.28, 0.24)
    d = smax(d, -oral_hollow, 0.035)

    # Flatten top alveolar shelf for lower teeth placement
    d = gaussian_filter(d, sigma=0.35)
    verts, normals, faces = extract_surface_nets(d, origin, step, taubin_iters=2)

    base_rgb = np.array([0.810, 0.745, 0.620], dtype=np.float32)
    ao = np.clip(0.65 + 0.35 * np.clip(normals[:, 2] * 0.6 + normals[:, 1] * 0.4 + 0.5, 0.0, 1.0), 0.35, 1.0)
    colors = (base_rgb * ao[:, None]).astype(np.float32)
    return verts, normals, faces, colors


# ---------------------------------------------------------------------------
# Parametric Mesh Combiners (Teeth & Ornate Gothic Crown)
# ---------------------------------------------------------------------------

def append_mesh(acc: Dict[str, List[np.ndarray]],
                verts: np.ndarray, faces: np.ndarray,
                color: Tuple[float, float, float] | np.ndarray) -> None:
    offset = sum(len(v) for v in acc["verts"])
    acc["verts"].append(verts.astype(np.float32))
    acc["faces"].append((faces + offset).astype(np.uint32))
    if isinstance(color, np.ndarray) and color.ndim == 2:
        acc["colors"].append(color.astype(np.float32))
    else:
        c = np.tile(np.array(color, dtype=np.float32), (len(verts), 1))
        acc["colors"].append(c)


def make_beveled_tooth(width: float, height: float, depth: float,
                       is_upper: bool, pointed: float = 0.0) -> Tuple[np.ndarray, np.ndarray, np.ndarray]:
    """Build an individually faceted anatomical tooth with root collar taper and crown relief."""
    rings = 7
    segs = 10
    verts_l: List[List[float]] = []
    # Vertical profile from root collar (0) to biting/occlusal tip (1)
    profile = [
        (0.00, 0.62, 0.62),
        (0.18, 0.90, 0.88),
        (0.45, 1.00, 1.00),
        (0.75, 0.96, 0.86),
        (0.92, 0.78 - 0.35 * pointed, 0.44 - 0.15 * pointed),
        (1.00, 0.52 - 0.42 * pointed, 0.18),
    ]
    sign = -1.0 if is_upper else 1.0
    for r_idx, (t, sx, sz) in enumerate(profile):
        y = sign * t * height
        for s_idx in range(segs):
            ang = 2.0 * math.pi * s_idx / segs
            # Slightly flatter labial/lingual faces (square-rounded cross section)
            ca, sa = math.cos(ang), math.sin(ang)
            sq_x = math.copysign(abs(ca) ** 0.75, ca)
            sq_z = math.copysign(abs(sa) ** 0.75, sa)
            verts_l.append([sq_x * width * 0.5 * sx, y, sq_z * depth * 0.5 * sz])
    # Top & bottom cap centers
    top_idx = len(verts_l)
    verts_l.append([0.0, 0.0, 0.0])
    tip_idx = len(verts_l)
    verts_l.append([0.0, sign * height * (1.03 if pointed > 0.2 else 0.98), 0.0])

    verts = np.array(verts_l, dtype=np.float32)
    faces_l: List[List[int]] = []
    n_prof = len(profile)
    for r in range(n_prof - 1):
        for s in range(segs):
            sn = (s + 1) % segs
            a = r * segs + s
            b = r * segs + sn
            c = (r + 1) * segs + sn
            d = (r + 1) * segs + s
            if is_upper:
                faces_l.extend([[a, c, b], [a, d, c]])
            else:
                faces_l.extend([[a, b, c], [a, c, d]])

    # Close caps with consistent winding
    for s in range(segs):
        sn = (s + 1) % segs
        base = (n_prof - 1) * segs
        if is_upper:
            faces_l.append([top_idx, s, sn])
            faces_l.append([tip_idx, base + sn, base + s])
        else:
            faces_l.append([top_idx, sn, s])
            faces_l.append([tip_idx, base + s, base + sn])

    faces = np.array(faces_l, dtype=np.uint32)
    # Vertex AO shading: darker bone root collar, aged ivory crown enamel
    v_t = np.abs(verts[:, 1]) / max(height, 1e-4)
    root_c = np.array([0.46, 0.39, 0.31], dtype=np.float32)
    enamel_c = np.array([0.87, 0.82, 0.71], dtype=np.float32)
    colors = root_c * (1.0 - v_t[:, None]) + enamel_c * v_t[:, None]
    return verts, faces, colors


def build_teeth_mesh() -> Tuple[np.ndarray, np.ndarray, np.ndarray, np.ndarray]:
    acc: Dict[str, List[np.ndarray]] = {"verts": [], "faces": [], "colors": []}
    # U-arch parametrization across 14 upper + 14 lower teeth
    num_per_jaw = 14
    for jaw in ("upper", "lower"):
        is_upper = jaw == "upper"
        y_base = -0.365 if is_upper else -0.585
        rx = 0.252 if is_upper else 0.236
        rz = 0.415 if is_upper else 0.395
        z_center = 0.165 if is_upper else 0.155

        for idx in range(num_per_jaw):
            # Parameter u in [-1, 1], denser anteriorly
            u = -1.0 + 2.0 * (idx + 0.5) / num_per_jaw
            ang = u * 1.42  # radians from straight front (+Z)
            px = math.sin(ang) * rx
            pz = z_center + math.cos(ang) * rz

            abs_u = abs(u)
            if abs_u < 0.22:
                # Central & lateral incisors
                tw, th, td, pt = (0.044, 0.088, 0.042, 0.0) if abs_u < 0.11 else (0.038, 0.082, 0.040, 0.05)
            elif abs_u < 0.38:
                # Canines (longer & subtly pointed)
                tw, th, td, pt = (0.042, 0.098, 0.048, 0.65)
            elif abs_u < 0.66:
                # Premolars
                tw, th, td, pt = (0.046, 0.078, 0.056, 0.15)
            else:
                # Broad molars
                tw, th, td, pt = (0.058, 0.072, 0.068, 0.05)

            if not is_upper:
                tw *= 0.90
                th *= 0.90

            v, f, c = make_beveled_tooth(tw, th, td, is_upper=is_upper, pointed=pt)
            # Rotate tooth to face radially outward along arch tangent + subtle natural inclination
            yaw = math.atan2(px, (pz - z_center) * 0.72)
            cy, sy = math.cos(yaw), math.sin(yaw)
            vx = v[:, 0] * cy + v[:, 2] * sy
            vz = -v[:, 0] * sy + v[:, 2] * cy
            v_rot = np.stack([vx + px, v[:, 1] + y_base, vz + pz], axis=1)
            append_mesh(acc, v_rot, f, c)

    verts = np.vstack(acc["verts"])
    faces = np.vstack(acc["faces"])
    colors = np.vstack(acc["colors"])
    normals = compute_vertex_normals(verts, faces).astype(np.float32)
    return verts, normals, faces, colors


# ---------------------------------------------------------------------------
# 2. Ornate Gothic Royal Crown Meshes
# ---------------------------------------------------------------------------

def crown_ellipse(theta: float, y_offset: float = 0.0) -> Tuple[float, float, float, float]:
    """
    Craniometric elliptical crown fit clearing frontal eminence cleanly so the ornate
    gold circlet sits proud and unbroken around the upper skull perimeter.
    """
    flare = 1.0 + 0.095 * y_offset
    rx = 0.642 * flare
    rz = 0.768 * flare
    front_pinch = 1.0 - 0.022 * max(0.0, math.cos(theta))
    rx_eff = rx * front_pinch
    x = math.sin(theta) * rx_eff
    z = -0.08 + math.cos(theta) * rz
    nx = math.sin(theta) / max(rx_eff, 1e-4)
    nz = math.cos(theta) / max(rz, 1e-4)
    ln = math.hypot(nx, nz)
    return x, z, nx / ln, nz / ln


def build_loft_band(theta_steps: int, profile: List[Tuple[float, float]],
                    thickness_fn=None) -> Tuple[np.ndarray, np.ndarray, np.ndarray]:
    """Sweep an ornate molded gothic circlet cross-section around the skull ellipse."""
    verts_l: List[List[float]] = []
    colors_l: List[List[float]] = []
    m = len(profile)

    for s in range(theta_steps):
        th = 2.0 * math.pi * s / theta_steps
        # Ornate embossed gothic fret relief around outer band
        emboss = 0.008 * math.cos(th * 16.0) + 0.005 * math.sin(th * 8.0)
        for p_idx, (py, dr_out) in enumerate(profile):
            rel = thickness_fn(th, p_idx) if thickness_fn else dr_out + (emboss if dr_out > 0 else 0.0)
            cx, cz, nx, nz = crown_ellipse(th, py - 0.59)
            verts_l.append([cx + nx * rel, py, cz + nz * rel])
            # Slight crevice patina darkening in recesses
            patina = 0.72 if abs(dr_out) < 0.015 else 1.0
            colors_l.append([0.69 * patina, 0.54 * patina, 0.26 * patina])

    faces_l: List[List[int]] = []
    for s in range(theta_steps):
        sn = (s + 1) % theta_steps
        for p in range(m):
            pn = (p + 1) % m
            a = s * m + p
            b = sn * m + p
            c = sn * m + pn
            d = s * m + pn
            faces_l.extend([[a, c, b], [a, d, c]])

    verts = np.array(verts_l, dtype=np.float32)
    faces = np.array(faces_l, dtype=np.uint32)
    normals = compute_vertex_normals(verts, faces).astype(np.float32)
    colors = np.array(colors_l, dtype=np.float32)
    return verts, normals, faces, colors


def make_gothic_pointed_arch(theta: float, arch_width_rad: float,
                             base_y: float, peak_y: float,
                             asymmetry: float) -> Tuple[np.ndarray, np.ndarray, np.ndarray]:
    """
    Build a tall, carved pointed gothic spire & ogive tracery arch standing on the circlet:
      - Left & right sweeping gothic ribs curving inward to a sharp irregular peak
      - Central vertical spine rib & gothic trefoil finial cross-tip
      - Pierced gothic arch void cleanly framed between the ribs
    """
    acc: Dict[str, List[np.ndarray]] = {"verts": [], "faces": [], "colors": []}
    segs = 10

    def rib_tube(pts: np.ndarray, r0: float, r1: float, shade: float) -> None:
        # Sweep octagon tube along 3D curve pts (N x 3)
        n_pts = len(pts)
        ring_v: List[List[float]] = []
        ring_c: List[List[float]] = []
        n_sides = 6
        for i in range(n_pts):
            t = i / max(n_pts - 1, 1)
            r = r0 * (1.0 - t) + r1 * t
            tang = pts[min(i + 1, n_pts - 1)] - pts[max(i - 1, 0)]
            t_len = np.linalg.norm(tang)
            tang = tang / max(t_len, 1e-6)
            # Construct orthonormal frame around tangent
            up_ref = np.array([1.0, 0.0, 0.0]) if abs(tang[0]) < 0.8 else np.array([0.0, 1.0, 0.0])
            b1 = np.cross(tang, up_ref)
            b1 /= max(np.linalg.norm(b1), 1e-6)
            b2 = np.cross(tang, b1)
            col_dark = np.array([0.48 * shade, 0.37 * shade, 0.17 * shade], dtype=np.float32)
            col_bright = np.array([0.72 * shade, 0.57 * shade, 0.28 * shade], dtype=np.float32)
            for s in range(n_sides):
                ang = 2.0 * math.pi * s / n_sides
                off = (math.cos(ang) * b1 + math.sin(ang) * b2) * r
                p = pts[i] + off
                ring_v.append([float(p[0]), float(p[1]), float(p[2])])
                ring_c.append(col_bright if s in (0, 1, 5) else col_dark)

        f_list: List[List[int]] = []
        for i in range(n_pts - 1):
            for s in range(n_sides):
                sn = (s + 1) % n_sides
                a = i * n_sides + s
                b = i * n_sides + sn
                c = (i + 1) * n_sides + sn
                d = (i + 1) * n_sides + s
                f_list.extend([[a, c, b], [a, d, c]])

        # Cap tip
        tip_idx = len(ring_v)
        p_tip = pts[-1] + (pts[-1] - pts[-2]) * 0.45
        ring_v.append([float(p_tip[0]), float(p_tip[1]), float(p_tip[2])])
        ring_c.append([0.74 * shade, 0.59 * shade, 0.29 * shade])
        base_last = (n_pts - 1) * n_sides
        for s in range(n_sides):
            sn = (s + 1) % n_sides
            f_list.append([tip_idx, base_last + s, base_last + sn])

        append_mesh(acc, np.array(ring_v), np.array(f_list), np.array(ring_c))

    peak_th = theta + asymmetry * 0.035

    # 1. Left & right outer pointed gothic ogive arch ribs
    for side in (-1.0, 1.0):
        pts_outer = []
        pts_inner = []
        for i in range(segs + 1):
            t = i / segs
            # Pointed gothic ogive curve (steep inward sweep near crown peak)
            curve_in = 1.0 - (t ** 1.38)
            th = peak_th + side * arch_width_rad * 0.5 * curve_in
            y = base_y + (peak_y - base_y) * (t ** 0.92)
            # Subtle regal outward flare near crown tips
            cx, cz, nx, nz = crown_ellipse(th, y - 0.59)
            rad_off = 0.022 + 0.020 * (t ** 1.6)
            pts_outer.append([cx + nx * rad_off, y, cz + nz * rad_off])

            # Inner recessed tracery foil ribs supporting middle arch
            if t <= 0.72:
                t_in = t / 0.72
                th_in = peak_th + side * arch_width_rad * 0.26 * (1.0 - t_in ** 1.5)
                y_in = base_y + (peak_y - base_y) * 0.62 * t_in
                cx2, cz2, nx2, nz2 = crown_ellipse(th_in, y_in - 0.59)
                pts_inner.append([cx2 + nx2 * (rad_off - 0.004), y_in, cz2 + nz2 * (rad_off - 0.004)])

        rib_tube(np.array(pts_outer), 0.024, 0.010, shade=1.0)
        if len(pts_inner) > 2:
            rib_tube(np.array(pts_inner), 0.015, 0.008, shade=0.88)

    # 2. Central pierced spire column + Gothic fleuron spearhead finial at apex
    cx_p, cz_p, nx_p, nz_p = crown_ellipse(peak_th, peak_y - 0.59)
    apex = np.array([cx_p + nx_p * 0.042, peak_y, cz_p + nz_p * 0.042])
    base_mid = np.array([
        crown_ellipse(theta, 0.0)[0] + crown_ellipse(theta, 0.0)[2] * 0.020,
        base_y,
        crown_ellipse(theta, 0.0)[1] + crown_ellipse(theta, 0.0)[3] * 0.020,
    ])
    spine_pts = np.linspace(base_mid, apex + np.array([0.0, 0.095, 0.0]), 7)
    rib_tube(spine_pts, 0.017, 0.004, shade=0.96)

    # Ornate lateral cross-arms / gothic crockets just below finial tip
    tang_h = np.array([-nz_p, 0.0, nx_p])
    for side in (-1.0, 1.0):
        crocket_start = apex + np.array([0.0, -0.045, 0.0])
        crocket_end = apex + side * tang_h * 0.048 + np.array([0.0, 0.005, 0.0])
        rib_tube(np.linspace(crocket_start, crocket_end, 4), 0.011, 0.004, shade=0.92)

    verts = np.vstack(acc["verts"])
    faces = np.vstack(acc["faces"])
    colors = np.vstack(acc["colors"])
    normals = compute_vertex_normals(verts, faces).astype(np.float32)
    return verts, normals, faces, colors


def make_faceted_gem(center: np.ndarray, normal: np.ndarray,
                     rx: float, ry: float, rz: float,
                     bezel_color=(0.56, 0.43, 0.20),
                     gem_color=(0.72, 0.12, 0.23)) -> Tuple[Tuple[np.ndarray, np.ndarray, np.ndarray, np.ndarray],
                                                              Tuple[np.ndarray, np.ndarray, np.ndarray, np.ndarray]]:
    """Create a dark crimson octagonal/cabochon ruby crystal + gold claw bezel frame."""
    t_h = np.array([-normal[2], 0.0, normal[0]], dtype=np.float32)
    t_h /= max(np.linalg.norm(t_h), 1e-6)
    up = np.cross(normal, t_h)
    up /= max(np.linalg.norm(up), 1e-6)

    # Gemstone faceted 8-sided cut
    sides = 8
    gv: List[np.ndarray] = []
    for s in range(sides):
        ang = 2.0 * math.pi * s / sides + math.pi / 8.0
        p = center + t_h * (math.cos(ang) * rx) + up * (math.sin(ang) * ry)
        gv.append(p)
    for s in range(sides):
        ang = 2.0 * math.pi * s / sides + math.pi / 8.0
        p = center + normal * (rz * 0.65) + t_h * (math.cos(ang) * rx * 0.56) + up * (math.sin(ang) * ry * 0.56)
        gv.append(p)
    gv.append(center + normal * rz * 0.72)  # table center
    gv.append(center - normal * rz * 0.20)  # back pavilion

    g_verts = np.array(gv, dtype=np.float32)
    gf: List[List[int]] = []
    for s in range(sides):
        sn = (s + 1) % sides
        gf.extend([[s, sn, sides + sn], [s, sides + sn, sides + s]])
        gf.append([sides * 2, sides + s, sides + sn])
        gf.append([sides * 2 + 1, sn, s])
    g_faces = np.array(gf, dtype=np.uint32)
    g_norm = compute_vertex_normals(g_verts, g_faces).astype(np.float32)
    g_col = np.tile(np.array(gem_color, dtype=np.float32), (len(g_verts), 1))

    # Antique gold bezel rim surrounding gemstone
    bv: List[np.ndarray] = []
    for s in range(sides):
        ang = 2.0 * math.pi * s / sides + math.pi / 8.0
        p0 = center - normal * 0.008 + t_h * (math.cos(ang) * rx * 1.32) + up * (math.sin(ang) * ry * 1.28)
        bv.append(p0)
    for s in range(sides):
        ang = 2.0 * math.pi * s / sides + math.pi / 8.0
        p1 = center + normal * (rz * 0.34) + t_h * (math.cos(ang) * rx * 1.05) + up * (math.sin(ang) * ry * 1.02)
        bv.append(p1)
    bv.append(center - normal * 0.012)
    b_verts = np.array(bv, dtype=np.float32)
    bf: List[List[int]] = []
    for s in range(sides):
        sn = (s + 1) % sides
        bf.extend([[s, sn, sides + sn], [s, sides + sn, sides + s]])
        bf.append([sides * 2, sn, s])
    b_faces = np.array(bf, dtype=np.uint32)
    b_norm = compute_vertex_normals(b_verts, b_faces).astype(np.float32)
    b_col = np.tile(np.array(bezel_color, dtype=np.float32), (len(b_verts), 1))

    return (b_verts, b_norm, b_faces, b_col), (g_verts, g_norm, g_faces, g_col)


def build_crown_meshes():
    # Crown circlet sits proud around upper cranium (y ~ 0.60 .. 0.83) clearing forehead mesh cleanly
    profile = [
        (0.600, 0.004),
        (0.600, 0.042),
        (0.630, 0.052),
        (0.650, 0.036),
        (0.710, 0.035),
        (0.780, 0.037),
        (0.804, 0.053),
        (0.828, 0.044),
        (0.828, 0.004),
    ]
    c_verts, c_norm, c_faces, c_col = build_loft_band(theta_steps=96, profile=profile)

    # 8 irregular pointed gothic cathedral arches rising around perimeter
    arch_specs = [
        # (theta, width_rad, peak_y, asym, gem_at_peak)
        (0.0, 0.36, 1.40, 0.0, True),            # tall regal front spire
        (math.pi * 0.25, 0.28, 1.15, -0.3, False),
        (math.pi * 0.50, 0.32, 1.26, 0.25, True),  # right lateral spire
        (math.pi * 0.75, 0.26, 1.11, -0.2, False),
        (math.pi * 1.00, 0.32, 1.24, 0.1, True),   # occipital rear spire
        (math.pi * 1.25, 0.26, 1.12, 0.3, False),
        (math.pi * 1.50, 0.32, 1.27, -0.22, True), # left lateral spire
        (math.pi * 1.75, 0.28, 1.16, 0.28, False),
    ]

    arch_acc: Dict[str, List[np.ndarray]] = {"verts": [], "faces": [], "colors": []}
    gem_acc: Dict[str, List[np.ndarray]] = {"verts": [], "faces": [], "colors": []}
    bezel_acc: Dict[str, List[np.ndarray]] = {"verts": [], "faces": [], "colors": []}

    for th, wid, peak_y, asym, has_peak_gem in arch_specs:
        av, _, af, ac = make_gothic_pointed_arch(th, wid, base_y=0.815, peak_y=peak_y, asymmetry=asym)
        append_mesh(arch_acc, av, af, ac)

        # Circlet cardinal gemstone bezel under each arch
        cx, cz, nx, nz = crown_ellipse(th, 0.12)
        nrm = np.array([nx, 0.10, nz], dtype=np.float32)
        nrm /= np.linalg.norm(nrm)
        pos = np.array([cx + nx * 0.044, 0.715, cz + nz * 0.044], dtype=np.float32)
        is_front = abs(th) < 0.01
        rx_g = 0.036 if is_front else 0.026
        ry_g = 0.048 if is_front else 0.034
        bezel_tuple, gem_tuple = make_faceted_gem(pos, nrm, rx=rx_g, ry=ry_g, rz=0.026)
        append_mesh(bezel_acc, bezel_tuple[0], bezel_tuple[2], bezel_tuple[3])
        append_mesh(gem_acc, gem_tuple[0], gem_tuple[2], gem_tuple[3])

        # Restrained upper ruby inside the four major spires
        if has_peak_gem:
            py_u = 1.00 if is_front else 0.94
            cx2, cz2, nx2, nz2 = crown_ellipse(th, py_u - 0.59)
            nrm2 = np.array([nx2, 0.14, nz2], dtype=np.float32)
            nrm2 /= np.linalg.norm(nrm2)
            pos2 = np.array([cx2 + nx2 * 0.042, py_u, cz2 + nz2 * 0.042], dtype=np.float32)
            bz2, gm2 = make_faceted_gem(pos2, nrm2, rx=0.024, ry=0.032, rz=0.020)
            append_mesh(bezel_acc, bz2[0], bz2[2], bz2[3])
            append_mesh(gem_acc, gm2[0], gm2[2], gm2[3])

    # Merge bezels onto circlet geometry so circlet & bezels share antique gold material cleanly
    circlet_acc: Dict[str, List[np.ndarray]] = {"verts": [], "faces": [], "colors": []}
    append_mesh(circlet_acc, c_verts, c_faces, c_col)
    for b_v, b_f, b_c in zip(bezel_acc["verts"], bezel_acc["faces"], bezel_acc["colors"]):
        # re-append individually using raw offsets cleanly
        pass

    final_circlet_v = np.vstack([c_verts] + bezel_acc["verts"]).astype(np.float32)
    off = len(c_verts)
    b_faces_fixed: List[np.ndarray] = []
    # Recompute exact bezel offsets
    cum = len(c_verts)
    bezel_v_all = np.vstack(bezel_acc["verts"])
    # Wait: append_mesh already offset bezel_acc["faces"] relative to bezel_acc["verts"]!
    final_circlet_f = np.vstack([c_faces, np.vstack(bezel_acc["faces"]) + off]).astype(np.uint32)
    final_circlet_c = np.vstack([c_col] + bezel_acc["colors"]).astype(np.float32)
    final_circlet_n = compute_vertex_normals(final_circlet_v, final_circlet_f).astype(np.float32)

    arch_v = np.vstack(arch_acc["verts"]).astype(np.float32)
    arch_f = np.vstack(arch_acc["faces"]).astype(np.uint32)
    arch_c = np.vstack(arch_acc["colors"]).astype(np.float32)
    arch_n = compute_vertex_normals(arch_v, arch_f).astype(np.float32)

    gem_v = np.vstack(gem_acc["verts"]).astype(np.float32)
    gem_f = np.vstack(gem_acc["faces"]).astype(np.uint32)
    gem_c = np.vstack(gem_acc["colors"]).astype(np.float32)
    gem_n = compute_vertex_normals(gem_v, gem_f).astype(np.float32)

    return {
        "crown_gold_circlet": (final_circlet_v, final_circlet_n, final_circlet_f, final_circlet_c),
        "crown_gothic_arches": (arch_v, arch_n, arch_f, arch_c),
        "crown_crimson_gemstones": (gem_v, gem_n, gem_f, gem_c),
    }


# ---------------------------------------------------------------------------
# Standard glTF 2.0 Binary (.glb) Serializer
# ---------------------------------------------------------------------------

def write_glb(path: str, parts: List[Tuple[str, np.ndarray, np.ndarray, np.ndarray, np.ndarray, dict]]) -> None:
    """Write a multi-node standard glTF 2.0 binary file readable cleanly by Three.js GLTFLoader."""
    bin_chunks = bytearray()
    buffer_views = []
    accessors = []
    meshes = []
    nodes = []
    materials = []

    def pad4(buf: bytearray) -> None:
        while len(buf) % 4 != 0:
            buf.append(0)

    for mat_idx, (name, verts, normals, faces, colors, mat_props) in enumerate(parts):
        verts = np.ascontiguousarray(verts, dtype=np.float32)
        normals = np.ascontiguousarray(normals, dtype=np.float32)
        colors = np.ascontiguousarray(colors, dtype=np.float32)
        faces_flat = np.ascontiguousarray(faces.reshape(-1), dtype=np.uint32)

        def add_bv(data: bytes, target: int) -> int:
            pad4(bin_chunks)
            offset = len(bin_chunks)
            bin_chunks.extend(data)
            bv_idx = len(buffer_views)
            buffer_views.append({
                "buffer": 0,
                "byteOffset": offset,
                "byteLength": len(data),
                "target": target,
            })
            return bv_idx

        bv_pos = add_bv(verts.tobytes(), 34962)
        bv_nrm = add_bv(normals.tobytes(), 34962)
        bv_col = add_bv(colors.tobytes(), 34962)
        bv_idx = add_bv(faces_flat.tobytes(), 34963)

        vmin = verts.min(axis=0).tolist()
        vmax = verts.max(axis=0).tolist()

        acc_pos = len(accessors)
        accessors.append({
            "bufferView": bv_pos,
            "componentType": 5126,  # FLOAT
            "count": int(len(verts)),
            "type": "VEC3",
            "min": [float(x) for x in vmin],
            "max": [float(x) for x in vmax],
        })
        acc_nrm = len(accessors)
        accessors.append({
            "bufferView": bv_nrm,
            "componentType": 5126,
            "count": int(len(normals)),
            "type": "VEC3",
        })
        acc_col = len(accessors)
        accessors.append({
            "bufferView": bv_col,
            "componentType": 5126,
            "count": int(len(colors)),
            "type": "VEC3",
        })
        acc_idx = len(accessors)
        accessors.append({
            "bufferView": bv_idx,
            "componentType": 5125,  # UNSIGNED_INT
            "count": int(len(faces_flat)),
            "type": "SCALAR",
        })

        materials.append({"name": f"{name}_mat", **mat_props})
        meshes.append({
            "name": name,
            "primitives": [{
                "attributes": {
                    "POSITION": acc_pos,
                    "NORMAL": acc_nrm,
                    "COLOR_0": acc_col,
                },
                "indices": acc_idx,
                "material": mat_idx,
            }],
        })
        nodes.append({"name": name, "mesh": mat_idx})

    pad4(bin_chunks)
    gltf = {
        "asset": {"version": "2.0", "generator": "SAKHO115 Observatory Anatomical SDF Builder"},
        "scene": 0,
        "scenes": [{"nodes": list(range(len(nodes)))}],
        "nodes": nodes,
        "meshes": meshes,
        "materials": materials,
        "bufferViews": buffer_views,
        "accessors": accessors,
        "buffers": [{"byteLength": len(bin_chunks)}],
    }

    json_bytes = json.dumps(gltf, separators=(",", ":")).encode("utf-8")
    while len(json_bytes) % 4 != 0:
        json_bytes += b" "

    total_len = 12 + 8 + len(json_bytes) + 8 + len(bin_chunks)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "wb") as f:
        f.write(struct.pack("<III", 0x46546C67, 2, total_len))
        f.write(struct.pack("<II", len(json_bytes), 0x4E4F534A))
        f.write(json_bytes)
        f.write(struct.pack("<II", len(bin_chunks), 0x004E4942))
        f.write(bin_chunks)


def main() -> None:
    cr_v, cr_n, cr_f, cr_c = build_cranium_mesh()
    md_v, md_n, md_f, md_c = build_mandible_mesh()
    th_v, th_n, th_f, th_c = build_teeth_mesh()

    bone_mat = {
        "pbrMetallicRoughness": {
            "baseColorFactor": [1.0, 1.0, 1.0, 1.0],
            "metallicFactor": 0.04,
            "roughnessFactor": 0.78,
        }
    }
    teeth_mat = {
        "pbrMetallicRoughness": {
            "baseColorFactor": [1.0, 1.0, 1.0, 1.0],
            "metallicFactor": 0.05,
            "roughnessFactor": 0.56,
        }
    }

    skull_out = "public/assets/models/anatomical-skull.glb"
    write_glb(skull_out, [
        ("skull_cranium", cr_v, cr_n, cr_f, cr_c, bone_mat),
        ("skull_mandible", md_v, md_n, md_f, md_c, bone_mat),
        ("skull_teeth", th_v, th_n, th_f, th_c, teeth_mat),
    ])

    crown = build_crown_meshes()
    gold_mat = {
        "pbrMetallicRoughness": {
            "baseColorFactor": [1.0, 1.0, 1.0, 1.0],
            "metallicFactor": 0.88,
            "roughnessFactor": 0.34,
        }
    }
    gem_mat = {
        "pbrMetallicRoughness": {
            "baseColorFactor": [1.0, 1.0, 1.0, 1.0],
            "metallicFactor": 0.15,
            "roughnessFactor": 0.18,
        },
        "emissiveFactor": [0.42, 0.04, 0.08],
    }

    crown_out = "public/assets/models/gothic-crown.glb"
    write_glb(crown_out, [
        ("crown_gold_circlet", *crown["crown_gold_circlet"], gold_mat),
        ("crown_gothic_arches", *crown["crown_gothic_arches"], gold_mat),
        ("crown_crimson_gemstones", *crown["crown_crimson_gemstones"], gem_mat),
    ])

    print(f"Wrote {skull_out}: {os.path.getsize(skull_out) / 1024:.1f} KB "
          f"(cranium {len(cr_f)} tris, mandible {len(md_f)} tris, teeth {len(th_f)} tris)")
    print(f"Wrote {crown_out}: {os.path.getsize(crown_out) / 1024:.1f} KB "
          f"(circlet {len(crown['crown_gold_circlet'][2])} tris, "
          f"arches {len(crown['crown_gothic_arches'][2])} tris, "
          f"gems {len(crown['crown_crimson_gemstones'][2])} tris)")


if __name__ == "__main__":
    main()
