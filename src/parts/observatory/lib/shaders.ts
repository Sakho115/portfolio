/**
 * GLSL Shaders for THE NEURAL COSMOS (Dense Node-Only Crowned Skull, Gold/Crimson Crown & 12 Project Globes).
 *
 * Calibrated for high-density (18k-25k+ nodes, 35k-55k+ segments) without additive blow-out:
 * - Three-class connection shading: Fine Filaments (0), Structural Pathways (1), Active Conduits (2).
 * - Multi-distance optical legibility: pin-sharp micro-nodes + anatomical ridge anchors.
 * - Independent dual-harmonic synaptic shimmer without uniform flashing.
 * - Spherical 3D self-depth shading on Project NeuralGlobes.
 */

export const COMMON_UNIFORMS = /* glsl */ `
  uniform float uTime;
  uniform float uCascadeTime;
  uniform vec2  uPointer;
  uniform float uAspect;

  uniform float uDriftScale;
  uniform float uDriftAmp;
  uniform float uDriftSpeed;

  uniform float uPointerRadius;
  uniform float uPointerBrightness;
  uniform float uPointerAttraction;

  uniform float uCascadeStep;
  uniform float uCascadeWidth;
  uniform float uCascadeBrightness;

  uniform float uFogNear;
  uniform float uFogFar;

  uniform vec3  uColorBone;
  uniform vec3  uColorOuter;
  uniform vec3  uColorAccent;
  uniform vec3  uColorSignalBlue;
  uniform vec3  uColorGold;
  uniform vec3  uColorDarkGold;
  uniform float uBlueSignalRatio;

  uniform float uActiveRegion;
  uniform float uRegionMix;
  uniform float uCrownPulse;
  uniform float uEyeGlow;
  uniform vec3  uCrownOffset;

  uniform vec3  uBaseTint;
`;

export const DRIFT = /* glsl */ `
  vec3 neuralSurfaceDrift(vec3 p, vec3 nrm, float isCrown) {
    float t = uTime * uDriftSpeed;
    vec3 q = p * uDriftScale;

    float wave =
      sin(q.y + q.x * 0.72 + t * 1.15) * 0.55 +
      sin(q.z * 1.32 - t * 0.85) * 0.45;

    return nrm * (wave * uDriftAmp) + uCrownOffset * isCrown;
  }
`;

export const ACTIVATION = /* glsl */ `
  float cascadeActivation(float hop) {
    if (hop > 9000.0) return 0.0;
    float arrival = hop * uCascadeStep;
    float dt = (uCascadeTime - arrival) / max(uCascadeWidth, 0.001);
    return exp(-dt * dt) * uCascadeBrightness;
  }

  float pointerProximity(vec4 clipPos) {
    if (clipPos.w <= 0.0 || uPointer.x > 10.0) return 0.0;
    vec2 ndc = clipPos.xy / clipPos.w;
    vec2 delta = (ndc - uPointer) * vec2(uAspect, 1.0);
    return 1.0 - smoothstep(0.0, uPointerRadius, length(delta));
  }

  vec4 applyPointerPull(inout vec4 mvPosition, vec4 clipPos, float proximity) {
    if (proximity <= 0.0) return clipPos;
    vec2 ndc = clipPos.xy / clipPos.w;
    vec2 dir = uPointer - ndc;
    mvPosition.xy += (dir / (length(dir) + 1e-5)) * proximity * uPointerAttraction;
    return projectionMatrix * mvPosition;
  }

  float computeRegionEmphasis(float nodeReg, float hop, float role) {
    float isEye = 1.0 - step(0.45, abs(role - 1.0));
    float eyeBoost = isEye * uEyeGlow * 1.35;

    if (uActiveRegion < -0.5 || uRegionMix <= 0.001) return 1.0 + eyeBoost;

    float directMatch = 1.0 - step(0.45, abs(nodeReg - uActiveRegion));
    float crownBleed = step(4.5, uActiveRegion) * (1.0 - smoothstep(0.0, 10.0, hop)) * 0.82;
    float targetScore = clamp(max(directMatch, crownBleed), 0.0, 1.0);

    return mix(1.0, mix(0.76, 1.44, targetScore), uRegionMix) + eyeBoost;
  }
`;

export const GRADING = /* glsl */ `
  /**
   * Preserves crisp anatomical front/3-4 silhouette at 1.0 while attenuating rear
   * braincase walls (~0.06) so empty orbital sockets & nasal aperture remain pure dark voids.
   */
  float computeViewFacing(vec3 surfaceNrm, vec3 mvPos, float role) {
    vec3 vNrm = normalize(normalMatrix * surfaceNrm);
    vec3 toCam = normalize(-mvPos);
    float facing = dot(vNrm, toCam);

    float isCrownRole = step(2.5, role);
    float skullAtten = mix(0.06, 1.0, smoothstep(-0.16, 0.14, facing));
    float crownAtten = mix(0.38, 1.0, smoothstep(-0.32, 0.18, facing));
    return mix(skullAtten, crownAtten, isCrownRole);
  }

  vec3 resolveRoleColor(float role, vec3 defaultTint, float depth, float isLine) {
    float nearD = uFogNear * 0.42;
    float t = clamp((depth - nearD) / max(uFogFar - nearD, 0.001), 0.0, 1.0);
    vec3 depthGraded = mix(defaultTint, uColorOuter, smoothstep(0.0, 0.92, t));

    // Role 1: Eye Rim
    if (abs(role - 1.0) < 0.4) {
      vec3 eyeIdle = mix(uColorBone, uColorAccent, isLine * 0.65);
      vec3 eyeAwake = mix(uColorAccent, uColorSignalBlue, 0.24);
      return mix(eyeIdle, eyeAwake, uEyeGlow);
    }
    // Role 2: Individual Teeth Arcade
    if (abs(role - 2.0) < 0.4) {
      return mix(uColorBone, uColorOuter, isLine * 0.42);
    }
    // Role 3: Antique Gold Crown Filigree
    if (abs(role - 3.0) < 0.4) {
      vec3 radiantGold = mix(uColorGold * 1.18, uColorDarkGold * 1.12, smoothstep(-0.12, 0.8, t) * 0.5 + isLine * 0.28);
      return mix(radiantGold, vec3(0.95, 0.80, 0.44), uCrownPulse * 0.48);
    }
    // Role 4: Crown Crimson Gemstone Clusters
    if (abs(role - 4.0) < 0.4) {
      return mix(uColorAccent * 1.15, vec3(0.98, 0.28, 0.42), 0.35 + uCrownPulse * 0.56);
    }
    return depthGraded;
  }

  float depthFade(float depth) {
    return 1.0 - smoothstep(uFogNear, uFogFar, depth) * 0.56;
  }

  vec3 applyActivation(vec3 base, float activation, float role, float blueSeed) {
    float isCrownRole = step(2.5, role);
    float isEye = 1.0 - step(0.45, abs(role - 1.0));
    float useBlue = step(1.0 - uBlueSignalRatio - isEye * 0.22 * uEyeGlow, blueSeed);
    vec3 sig = mix(uColorAccent, uColorSignalBlue, useBlue * (1.0 - isCrownRole));
    sig = mix(sig, mix(uColorGold, uColorAccent, step(3.5, role)), isCrownRole);
    return mix(base, sig, clamp(activation * 0.62, 0.0, 0.86));
  }
`;

const VERTEX_PRELUDE = `${COMMON_UNIFORMS}\n${DRIFT}\n${ACTIVATION}\n${GRADING}`;

export const POINTS_VERTEX = /* glsl */ `
  ${VERTEX_PRELUDE}

  uniform float uPointSizeMul;
  uniform float uPointSizeMin;
  uniform float uPointSizeMax;

  attribute vec3  surfaceNormal;
  attribute float size;
  attribute float alpha;
  attribute float hop;
  attribute float phase;
  attribute float nodeRegion;
  attribute float nodeRole;
  attribute float isCrown;

  varying float vAlpha;
  varying float vActivation;
  varying vec3  vColor;

  void main() {
    vec3 drifted = position + neuralSurfaceDrift(position, surfaceNormal, isCrown);

    vec4 mvPosition = modelViewMatrix * vec4(drifted, 1.0);
    vec4 clipPos = projectionMatrix * mvPosition;

    float proximity = pointerProximity(clipPos);
    clipPos = applyPointerPull(mvPosition, clipPos, proximity);

    float depth = max(0.25, -mvPosition.z);
    float viewFacing = computeViewFacing(surfaceNormal, mvPosition.xyz, nodeRole);
    float regionGain = computeRegionEmphasis(nodeRegion, hop, nodeRole);

    float isEye = 1.0 - step(0.45, abs(nodeRole - 1.0));
    float isGem = 1.0 - step(0.45, abs(nodeRole - 4.0));

    // Independent autonomous synaptic firing + regional cascades (no uniform flash)
    float autoSpark = pow(max(0.5 + 0.5 * sin(uTime * 1.45 + phase * 3.17) * cos(uTime * 0.77 + phase * 1.91), 0.0), 7.0);
    float rawAct = cascadeActivation(hop)
      + autoSpark * 0.42
      + proximity * uPointerBrightness
      + isCrown * uCrownPulse * 0.46
      + isGem * (0.26 + 0.54 * uCrownPulse)
      + isEye * uEyeGlow * 1.15;

    float activation = rawAct * mix(0.42, 1.22, clamp(regionGain, 0.0, 1.0));
    float shimmer = 0.88 + 0.14 * sin(uTime * 1.35 + phase) * cos(uTime * 0.65 + phase * 1.41);

    gl_PointSize = clamp(
      size * shimmer * (1.0 + activation * 0.56) * (0.58 + 0.42 * viewFacing) * (uPointSizeMul / depth),
      uPointSizeMin,
      uPointSizeMax
    );
    gl_Position = clipPos;

    float seed = fract(phase * 0.15915494);
    vec3 baseCol = resolveRoleColor(nodeRole, uBaseTint, depth, 0.0);
    vColor = applyActivation(baseCol, activation, nodeRole, seed);
    vAlpha = alpha * viewFacing * depthFade(depth) * clamp(regionGain, 0.24, 1.38) * (0.86 + 0.14 * shimmer);
    vActivation = activation;
  }
`;

export const POINTS_FRAGMENT = /* glsl */ `
  varying float vAlpha;
  varying float vActivation;
  varying vec3  vColor;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;

    // Tight high-contrast gaussian core keeps 22k+ bone & gold nodes crisp without white blobbing
    float intensity = pow(max(1.0 - smoothstep(0.0, 0.5, dist), 0.0), 1.65);
    gl_FragColor = vec4(vColor * (1.04 + vActivation * 0.50), clamp(intensity * vAlpha * 0.94, 0.0, 0.96));
  }
`;

export const CONNECTIONS_VERTEX = /* glsl */ `
  ${VERTEX_PRELUDE}

  attribute vec3  surfaceNormal;
  attribute float alpha;
  attribute float hop;
  attribute float edgeT;
  attribute float edgeSeed;
  attribute float edgeClass;
  attribute float nodeRegion;
  attribute float nodeRole;
  attribute float isCrown;

  varying float vAlpha;
  varying float vActivation;
  varying float vT;
  varying float vSeed;
  varying float vClass;
  varying float vIsCrown;
  varying float vRole;
  varying vec3  vColor;

  void main() {
    vec3 drifted = position + neuralSurfaceDrift(position, surfaceNormal, isCrown);

    vec4 mvPosition = modelViewMatrix * vec4(drifted, 1.0);
    vec4 clipPos = projectionMatrix * mvPosition;

    float proximity = pointerProximity(clipPos);
    clipPos = applyPointerPull(mvPosition, clipPos, proximity);

    float depth = max(0.25, -mvPosition.z);
    float viewFacing = computeViewFacing(surfaceNormal, mvPosition.xyz, nodeRole);
    float regionGain = computeRegionEmphasis(nodeRegion, hop, nodeRole);

    float isEye = 1.0 - step(0.45, abs(nodeRole - 1.0));
    float activation = (cascadeActivation(hop)
      + proximity * uPointerBrightness
      + isCrown * uCrownPulse * 0.42
      + isEye * uEyeGlow * 0.95) * mix(0.38, 1.22, clamp(regionGain, 0.0, 1.0));

    gl_Position = clipPos;

    vec3 baseCol = resolveRoleColor(nodeRole, uBaseTint, depth, 1.0);
    // Fine filaments (class 0) stay cooler/deeper; active conduits (class 2) lean crimson/bone/gold
    vec3 classTint = edgeClass > 1.5
      ? mix(baseCol, mix(uColorAccent, uColorGold, isCrown * 0.72), 0.36)
      : edgeClass < 0.5
      ? mix(baseCol, uColorOuter, 0.42)
      : baseCol;

    vColor = applyActivation(classTint, activation, nodeRole, edgeSeed);

    // Calibrated three-tier base line opacity so 45k segments build sculptural depth cleanly
    float classOpacity = edgeClass < 0.5 ? 0.19 : (edgeClass < 1.5 ? 0.46 : 0.76);
    float crownBoost = mix(1.0, 1.55, isCrown);
    vAlpha = alpha * classOpacity * crownBoost * viewFacing * depthFade(depth) * clamp(regionGain, 0.20, 1.38);
    vActivation = activation;
    vT = edgeT;
    vSeed = edgeSeed;
    vClass = edgeClass;
    vIsCrown = isCrown;
    vRole = nodeRole;
  }
`;

export const CONNECTIONS_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uSignalSpeed;
  uniform float uSignalSharpness;
  uniform float uSignalTail;
  uniform float uSignalDensity;
  uniform float uSignalBrightness;
  uniform vec3  uColorAccent;
  uniform vec3  uColorSignalBlue;
  uniform vec3  uColorGold;
  uniform float uBlueSignalRatio;

  varying float vAlpha;
  varying float vActivation;
  varying float vT;
  varying float vSeed;
  varying float vClass;
  varying float vIsCrown;
  varying float vRole;
  varying vec3  vColor;

  void main() {
    vec3 color = vColor;
    float alpha = vAlpha;

    // Active Conduits (class 2) carry frequent signals; Structural Pathways (class 1) occasional;
    // Fine Filaments (class 0) stay crisp whisper-subtle connective tissue unless locally cascaded.
    float signalChance = vClass > 1.5 ? 0.82 : (vClass > 0.5 ? uSignalDensity : uSignalDensity * 0.22);

    if (vSeed < signalChance) {
      float spd = vClass > 1.5 ? uSignalSpeed * 1.18 : uSignalSpeed;
      float head = fract(uTime * spd + vSeed * 43.0);
      float dt = vT - head;
      dt -= floor(dt + 0.5);

      float core = exp(-dt * dt * uSignalSharpness);
      float tail = dt < 0.0 ? exp(dt * uSignalTail) * 0.52 : 0.0;
      float pulse = max(core, tail);

      float isBlue = step(1.0 - uBlueSignalRatio, fract(vSeed * 19.3));
      vec3 pulseColor = mix(uColorAccent, uColorSignalBlue, isBlue * (1.0 - vIsCrown));
      pulseColor = mix(pulseColor, uColorGold, step(2.5, vRole) * step(vRole, 3.5) * 0.55);

      float gain = vClass > 1.5 ? uSignalBrightness * 1.15 : uSignalBrightness * 0.72;
      color = mix(color, pulseColor, clamp(pulse, 0.0, 1.0));
      alpha += pulse * gain * vAlpha;
    }

    alpha += vActivation * (vClass < 0.5 ? 0.28 : 0.58) * vAlpha;
    gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.88));
  }
`;

// =============================================================================
// REUSABLE 3D-SHADED PLANET GLOBE SHADERS (Three-Class Edges + Spherical Depth)
// =============================================================================

export const PLANET_POINTS_VERTEX = /* glsl */ `
  uniform float uTime;
  uniform float uSizeMul;
  uniform float uHighlight;
  uniform float uOpacityScale;
  uniform float uPulseSpeed;

  attribute float size;
  attribute float phase;
  attribute vec3  nodeColor;

  varying vec3  vColor;
  varying float vAlpha;

  void main() {
    float breathe = sin(uTime * 1.55 + phase) * 0.012;
    vec3 pos = position * (1.0 + breathe);
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    vec4 centerMv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    gl_Position = projectionMatrix * mvPos;

    // Real spherical depth attenuation across globe hemisphere (bright near side, darker far side)
    vec3 rel = mvPos.xyz - centerMv.xyz;
    float relLen = max(length(rel), 1e-4);
    float frontDot = rel.z / relLen;
    float sphereShade = mix(0.28, 1.0, smoothstep(-0.72, 0.55, frontDot));

    float depth = max(0.4, -mvPos.z);
    float pulse = 0.84 + 0.18 * sin(uTime * uPulseSpeed + phase) * cos(uTime * 0.65 + phase * 1.4);
    gl_PointSize = clamp(
      size * pulse * (0.72 + 0.28 * sphereShade) * (1.0 + uHighlight * 0.34) * (uSizeMul / depth),
      1.1,
      8.5
    );

    vColor = nodeColor * (0.76 + 0.28 * sphereShade + uHighlight * 0.45);
    vAlpha = clamp((0.52 + 0.42 * sphereShade) * pulse * uOpacityScale, 0.05, 0.94);
  }
`;

export const PLANET_POINTS_FRAGMENT = /* glsl */ `
  varying vec3  vColor;
  varying float vAlpha;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;

    float intensity = pow(max(1.0 - smoothstep(0.0, 0.5, dist), 0.0), 1.85);
    gl_FragColor = vec4(vColor, intensity * vAlpha);
  }
`;

export const PLANET_LINES_VERTEX = /* glsl */ `
  uniform float uTime;
  uniform float uHighlight;
  uniform float uOpacityScale;

  attribute float edgeT;
  attribute float edgeSeed;
  attribute float edgeClass;
  attribute float phase;
  attribute vec3  edgeColor;

  varying float vT;
  varying float vSeed;
  varying float vClass;
  varying float vAlpha;
  varying vec3  vColor;

  void main() {
    float wave = sin(uTime * 1.55 + phase) * 0.012;
    vec3 pos = position * (1.0 + wave);
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    vec4 centerMv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    gl_Position = projectionMatrix * mvPos;

    vec3 rel = mvPos.xyz - centerMv.xyz;
    float relLen = max(length(rel), 1e-4);
    float frontDot = rel.z / relLen;
    float sphereShade = mix(0.24, 1.0, smoothstep(-0.75, 0.55, frontDot));

    float classGain = edgeClass < 0.5 ? 0.22 : (edgeClass < 1.5 ? 0.48 : 0.80);

    vT = edgeT;
    vSeed = edgeSeed;
    vClass = edgeClass;
    vColor = edgeColor * (0.68 + 0.34 * sphereShade + uHighlight * 0.58);
    vAlpha = clamp(classGain * sphereShade * (0.85 + uHighlight * 0.48) * uOpacityScale, 0.04, 0.88);
  }
`;

export const PLANET_LINES_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uHighlight;
  uniform vec3  uSignalColor;

  varying float vT;
  varying float vSeed;
  varying float vClass;
  varying float vAlpha;
  varying vec3  vColor;

  void main() {
    vec3 col = vColor;
    float alpha = vAlpha;

    float threshold = vClass > 1.5 ? 0.90 : (vClass > 0.5 ? 0.52 : 0.20);
    if (vSeed < threshold || uHighlight > 0.35) {
      float speed = (vClass > 1.5 ? 0.56 : 0.38) + uHighlight * 0.42;
      float head = fract(uTime * speed + vSeed * 29.0);
      float dt = vT - head;
      dt -= floor(dt + 0.5);
      float pulse = max(exp(-dt * dt * 280.0), dt < 0.0 ? exp(dt * 12.0) * 0.46 : 0.0);
      col = mix(col, uSignalColor, clamp(pulse, 0.0, 1.0));
      alpha += pulse * (0.48 + uHighlight * 0.72) * vAlpha;
    }

    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.94));
  }
`;

// =============================================================================
// ORBITAL SOLAR SYSTEM & COSMIC STARFIELD SHADERS
// =============================================================================

export const ORBIT_PULSE_VERTEX = /* glsl */ `
  attribute float angleNorm;

  varying float vAngle;

  void main() {
    vAngle = angleNorm;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const ORBIT_PULSE_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uSpeed;
  uniform float uBaseOpacity;
  uniform vec3  uColor;
  uniform vec3  uPulseColor;

  varying float vAngle;

  void main() {
    float head1 = fract(uTime * uSpeed);
    float head2 = fract(uTime * uSpeed + 0.5);

    float d1 = vAngle - head1;
    d1 -= floor(d1 + 0.5);
    float d2 = vAngle - head2;
    d2 -= floor(d2 + 0.5);

    float p1 = max(exp(-d1 * d1 * 520.0), d1 < 0.0 ? exp(d1 * 26.0) * 0.5 : 0.0);
    float p2 = max(exp(-d2 * d2 * 520.0), d2 < 0.0 ? exp(d2 * 26.0) * 0.45 : 0.0);
    float pulse = max(p1, p2);

    vec3 col = mix(uColor, uPulseColor, clamp(pulse, 0.0, 1.0));
    float alpha = uBaseOpacity + pulse * 0.42;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.75));
  }
`;

export const STARFIELD_VERTEX = /* glsl */ `
  uniform float uTime;
  uniform float uSizeMul;

  attribute float size;
  attribute float phase;
  attribute float lum;
  attribute vec3  starColor;

  varying float vAlpha;
  varying vec3  vColor;

  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float depth = max(2.0, -mvPos.z);
    float twinkle = 0.76 + 0.24 * sin(uTime * 0.85 + phase);
    gl_PointSize = clamp(size * twinkle * (uSizeMul / depth), 1.0, 4.2);

    vColor = starColor;
    vAlpha = lum * twinkle;
  }
`;

export const STARFIELD_FRAGMENT = /* glsl */ `
  varying float vAlpha;
  varying vec3  vColor;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float falloff = pow(max(1.0 - smoothstep(0.0, 0.5, dist), 0.0), 1.9);
    gl_FragColor = vec4(vColor, falloff * vAlpha);
  }
`;

export const NEBULA_VERTEX = /* glsl */ `
  varying vec3 vWorldDirection;

  void main() {
    vWorldDirection = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const NEBULA_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uIntensity;
  uniform vec3  uColorNebula;
  uniform vec3  uColorOuter;

  varying vec3 vWorldDirection;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.71, 0.113, 0.419));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);

    return mix(
      mix(mix(hash(i + vec3(0, 0, 0)), hash(i + vec3(1, 0, 0)), f.x),
          mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
      mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x),
          mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y),
      f.z
    );
  }

  float fbm(vec3 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 3; i++) {
      value += amplitude * noise(p);
      p *= 2.03;
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    vec3 dir = normalize(vWorldDirection);
    float clouds = fbm(dir * 2.2 + vec3(uTime, uTime * 0.5, -uTime * 0.3));
    float mass = pow(max(smoothstep(0.40, 0.94, clouds), 0.0), 2.2);
    vec3 color = mix(uColorNebula, uColorOuter, mass * 0.28) * mass * uIntensity;
    gl_FragColor = vec4(color, 1.0);
  }
`;
