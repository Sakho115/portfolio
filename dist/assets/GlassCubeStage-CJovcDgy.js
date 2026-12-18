import{j as s}from"./index-fMlhvnyD.js";import{a as b,z as ot,B as rt,i as it,d as nt,P as at}from"./lucide-3mGMSRRn.js";import{E as st}from"./correspondenceService-D7r3VXVC.js";import"./vendor-B3vSinCt.js";const je={atelier:{light:["#7A1E20","#C48B45","#E5C697","#FAF3E6"],glass:"#F5EFE3"},fire:{light:["#e6264d","#ff4d33","#ff8c26","#ffcc4d"],glass:"#ffe6db"},blue:{light:["#1a2acc","#2140f0","#3366ff","#5c8cff"],glass:"#ccd6f5"},violet:{light:["#3030ff","#4a3cff","#6a4cff","#8c6cff"],glass:"#d9d6f5"},sunset:{light:["#4057ff","#b84df2","#ff5c80","#ff8f38"],glass:"#edd6ff"},ocean:{light:["#3340e6","#338cff","#33d9f2","#73ffbf"],glass:"#d6edff"},lavender:{light:["#734dff","#a659ff","#d980ff","#ff99d9"],glass:"#ebdbff"},aurora:{light:["#8040ff","#3380ff","#1ae6b3","#80ff66"],glass:"#dbf5f2"},ice:{light:["#5a78ff","#8fb4ff","#cfe6ff","#ffffff"],glass:"#e8f0ff"}},Ze=`
uniform vec3 uCube;
uniform mat3 uOrient;
uniform vec3 uMove;
uniform vec3 uColors[8];
uniform vec3 uLight;
uniform vec3 uGlowColors[8];
uniform float uGlowSize;

const float PITCH = 0.96;
const float HALF = 0.45;
const float ROUND = 0.04;
const float REACH = 1.59;
const float IOR = 1.5;

vec3 turnAround(vec3 p, int axis, float angle) {
  float c = cos(angle), s = sin(angle);
  if (axis == 0) return vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z);
  if (axis == 1) return vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
  return vec3(c * p.x - s * p.y, s * p.x + c * p.y, p.z);
}

vec3 toCube(vec3 p) { return transpose(uOrient) * (p - uCube); }
vec3 toCubeDir(vec3 d) { return transpose(uOrient) * d; }
vec3 fromCube(vec3 p) { return uOrient * p + uCube; }
vec3 fromCubeDir(vec3 d) { return uOrient * d; }

float roundedBox(vec3 p) {
  vec3 q = abs(p) - vec3(HALF - ROUND);
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - ROUND;
}

vec3 boxNormal(vec3 p) {
  vec3 q = abs(p) - vec3(HALF - ROUND);
  vec3 m = max(q, 0.0);
  if (dot(m, m) > 1e-12) return normalize(m) * sign(p);
  if (q.x > q.y && q.x > q.z) return vec3(sign(p.x), 0.0, 0.0);
  return q.y > q.z ? vec3(0.0, sign(p.y), 0.0) : vec3(0.0, 0.0, sign(p.z));
}

vec3 halfCell(vec3 q) {
  return vec3(q.x < 0.0 ? -0.5 : 0.5, q.y < 0.0 ? -0.5 : 0.5, q.z < 0.0 ? -0.5 : 0.5);
}

vec3 ownFrame(vec3 q, out bool turned) {
  int axis = int(uMove.x + 0.5);
  bool moving = uMove.x > -0.5;
  vec3 cell = halfCell(q);
  if (moving) cell[axis] = -0.5 * uMove.y;
  vec3 local = q - cell * PITCH;
  turned = false;
  if (moving) {
    vec3 r = turnAround(q, axis, -uMove.z);
    vec3 c = halfCell(r);
    c[axis] = 0.5 * uMove.y;
    vec3 other = r - c * PITCH;
    if (roundedBox(other) < roundedBox(local)) {
      local = other;
      turned = true;
    }
  }
  return local;
}

vec3 ownToCube(vec3 v, bool turned) {
  return turned ? turnAround(v, int(uMove.x + 0.5), uMove.z) : v;
}

float boxExit(vec3 l, vec3 d) {
  vec3 side = vec3(d.x < 0.0 ? -1.0 : 1.0, d.y < 0.0 ? -1.0 : 1.0, d.z < 0.0 ? -1.0 : 1.0);
  vec3 t = (HALF - l * side) / max(abs(d), vec3(1e-6));
  return max(min(t.x, min(t.y, t.z)), 0.0);
}

float enterCube(vec3 o, vec3 d) {
  vec3 side = vec3(d.x < 0.0 ? -1.0 : 1.0, d.y < 0.0 ? -1.0 : 1.0, d.z < 0.0 ? -1.0 : 1.0);
  vec3 slow = max(abs(d), vec3(1e-6));
  vec3 near = (-HALF - o * side) / slow;
  vec3 far = (HALF - o * side) / slow;
  float enter = max(near.x, max(near.y, near.z));
  float leave = min(far.x, min(far.y, far.z));
  if (enter > leave || enter <= 0.0) return -1.0;
  vec3 p = abs(o + d * enter) - (HALF - ROUND);
  if ((p.x > 0.0 ? 1 : 0) + (p.y > 0.0 ? 1 : 0) + (p.z > 0.0 ? 1 : 0) < 2) return enter;
  float t = enter;
  for (int i = 0; i < 8; i++) {
    float s = roundedBox(o + d * t);
    if (s < 0.0002) return t;
    t += s;
    if (t > leave) return -1.0;
  }
  return t;
}

float hitCube(vec3 o, vec3 d, out float id) {
  id = -1.0;
  float b = dot(o, d);
  if (b * b - dot(o, o) + REACH * REACH < 0.0) return -1.0;
  int axis = int(uMove.x + 0.5);
  bool moving = uMove.x > -0.5;
  vec3 turnedO = moving ? turnAround(o, axis, -uMove.z) : o;
  vec3 turnedD = moving ? turnAround(d, axis, -uMove.z) : d;
  float best = 1e9;
  for (int i = 0; i < 8; i++) {
    vec3 cell = vec3(float(i / 4), float((i / 2) % 2), float(i % 2)) - 0.5;
    bool turning = moving && cell[axis] * uMove.y > 0.0;
    float t = enterCube((turning ? turnedO : o) - cell * PITCH, turning ? turnedD : d);
    if (t > 0.0 && t < best) {
      best = t;
      id = float(i);
    }
  }
  return id < 0.0 ? -1.0 : best;
}

vec3 glowPlace(int i) {
  return (vec3(float(i / 4), float((i / 2) % 2), float(i % 2)) - 0.5) * PITCH;
}

vec3 innerLight(vec3 s) {
  vec3 e = vec3(0.0);
  float k = 0.5 / (uGlowSize * uGlowSize);
  for (int i = 0; i < 8; i++) {
    vec3 d = s - glowPlace(i);
    e += uGlowColors[i] * exp(-dot(d, d) * k);
  }
  return e;
}
`,ct=`
const float STAGE_TOP = -1.06;
const float STAGE_SHOULDER = STAGE_TOP - 0.05;
const float STAGE_HEEL = STAGE_TOP - 0.55;
const float STAGE_BOTTOM = STAGE_TOP - 0.575;
const float STAGE_RADIUS = 2.42;
const float STAGE_TOP_RADIUS = 2.354;
const float STAGE_BOTTOM_RADIUS = 2.384;
const float STAGE_FLOOR = STAGE_BOTTOM - 0.004;

uniform vec3 uStageLow;
uniform vec3 uStageHigh;
uniform vec3 uStageLine;
uniform vec3 uStageShade;

vec3 stageTopLight(vec3 p, vec3 color);

struct StageHit {
  float depth;
  vec3 normal;
  bool isTop;
};

void stageDisk(vec3 origin, vec3 direction, float height, float radius, bool top, inout StageHit hit) {
  if (abs(direction.y) < 0.00001) return;
  float t = (height - origin.y) / direction.y;
  if (t <= 0.0 || t >= hit.depth) return;
  vec2 point = origin.xz + t * direction.xz;
  if (dot(point, point) > radius * radius) return;
  hit = StageHit(t, vec3(0.0, top ? 1.0 : -1.0, 0.0), top);
}

void stageSideHit(vec3 origin, vec3 direction, float t, vec2 heights, float slope, inout StageHit hit) {
  if (t <= 0.0 || t >= hit.depth) return;
  vec3 p = origin + t * direction;
  if (p.y < heights.x || p.y > heights.y) return;
  vec2 outward = normalize(p.xz);
  hit = StageHit(t, normalize(vec3(outward.x, -slope, outward.y)), false);
}

void stageSide(vec3 origin, vec3 direction, vec2 heights, vec2 radii, inout StageHit hit) {
  float slope = (radii.y - radii.x) / (heights.y - heights.x);
  float base = radii.x + slope * (origin.y - heights.x);
  float change = slope * direction.y;
  float a = dot(direction.xz, direction.xz) - change * change;
  float b = dot(origin.xz, direction.xz) - base * change;
  float c = dot(origin.xz, origin.xz) - base * base;
  if (abs(a) < 0.00001) {
    if (abs(b) > 0.00001) stageSideHit(origin, direction, -0.5 * c / b, heights, slope, hit);
    return;
  }
  float discriminant = b * b - a * c;
  if (discriminant < 0.0) return;
  float radical = sqrt(discriminant);
  float root = 1.0 / a;
  stageSideHit(origin, direction, (-b - radical) * root, heights, slope, hit);
  stageSideHit(origin, direction, (-b + radical) * root, heights, slope, hit);
}

float stageBand(float distance, float halfWidth) {
  return 1.0 - smoothstep(0.28 * halfWidth, halfWidth, abs(distance));
}

vec3 stageFinish(vec3 p, vec3 normal, bool top) {
  const vec3 light = vec3(-0.48, 0.77, 0.42);
  float key = max(dot(normal, light), 0.0);
  float sky = max(normal.y, 0.0);
  float fill = clamp(0.80 - 0.12 * p.x + 0.03 * p.z, 0.34, 1.0);
  float lit = clamp(0.52 * key + 0.36 * sky + 0.22 * fill, 0.0, 1.0);
  vec3 color = mix(uStageLow, uStageHigh, lit);
  float foot = 1.0 - smoothstep(STAGE_BOTTOM, STAGE_HEEL + 0.034, p.y);
  color = mix(color, color * uStageShade, foot * 0.34);
  if (top) {
    float radius = length(p.xz);
    float groove = stageBand(radius - 2.249, 0.021);
    float outerLip = stageBand(radius - 2.270, 0.014);
    float axial = min(abs(p.x), abs(p.z));
    float ticks = stageBand(axial, 0.036) * smoothstep(2.065, 2.095, radius) * (1.0 - smoothstep(2.214, 2.245, radius));
    float indexSpan = step(0.0, p.z) * smoothstep(0.32, 0.37, p.x) * (1.0 - smoothstep(0.82, 0.87, p.x));
    float indexMark = stageBand(radius - 2.113, 0.056) * indexSpan;
    float indexLip = stageBand(radius - 2.155, 0.026) * indexSpan;
    color = mix(color, mix(uStageHigh, vec3(1.0), 0.45), 0.55 * outerLip + 0.28 * indexLip);
    color = mix(color, uStageLine, 0.20 * groove + 0.42 * ticks + 0.58 * indexMark);
    color = stageTopLight(p, color);
  }
  return color;
}

vec4 stageFloorShadow(vec3 origin, vec3 direction, out float depth) {
  depth = 100.0;
  if (direction.y >= -0.00001) return vec4(0.0);
  float t = (STAGE_FLOOR - origin.y) / direction.y;
  if (t <= 0.0) return vec4(0.0);
  vec2 p = origin.xz + t * direction.xz;
  float radius = length(p - vec2(0.18, -0.15));
  float skirt = 1.0 - smoothstep(2.24, 3.14, radius);
  float contact = 1.0 - smoothstep(2.40, 2.63, length(p));
  float alpha = 0.25 * skirt + 0.18 * contact;
  if (alpha <= 0.0) return vec4(0.0);
  depth = t;
  return vec4(uStageLine * 0.62 * alpha, alpha);
}

vec4 renderStage(vec3 origin, vec3 direction, out float depth) {
  StageHit hit = StageHit(100.0, vec3(0.0), false);
  stageDisk(origin, direction, STAGE_TOP, STAGE_TOP_RADIUS, true, hit);
  stageDisk(origin, direction, STAGE_BOTTOM, STAGE_BOTTOM_RADIUS, false, hit);
  stageSide(origin, direction, vec2(STAGE_SHOULDER, STAGE_TOP), vec2(STAGE_RADIUS, STAGE_TOP_RADIUS), hit);
  stageSide(origin, direction, vec2(STAGE_HEEL, STAGE_SHOULDER), vec2(STAGE_RADIUS), hit);
  stageSide(origin, direction, vec2(STAGE_BOTTOM, STAGE_HEEL), vec2(STAGE_BOTTOM_RADIUS, STAGE_RADIUS), hit);
  depth = hit.depth;
  if (depth < 100.0) return vec4(stageFinish(origin + direction * depth, hit.normal, hit.isTop), 1.0);
  return stageFloorShadow(origin, direction, depth);
}
`,lt=`#version 300 es
precision highp float;
precision highp int;

in vec2 vUv;
out vec4 fragColor;

uniform float uAspect;
uniform float uViewHeight;
uniform float uCameraDistance;
uniform float uYaw;
uniform float uPitch;
uniform vec3 uLookAt;
uniform sampler2D uFloorLight;
uniform float uLightExtent;
uniform float uLightScale;
uniform int uPass;
uniform sampler2D uDrawn;
uniform float uDark;
uniform vec3 uBackLow;
uniform vec3 uBackHigh;
uniform vec3 uStudioLow;
uniform vec3 uStudioHigh;
uniform vec3 uBand;
uniform vec3 uFloorColor;
uniform float uVignette;
uniform float uSpill;
uniform vec3 uHalo;
uniform vec3 uGlass;
uniform float uShadow;
uniform float uMilk;

${Ze}

${ct}

vec3 orbit(vec3 p, vec2 yaw, vec2 pitch) {
  vec3 q = vec3(p.x, pitch.x * p.y - pitch.y * p.z, pitch.y * p.y + pitch.x * p.z);
  return vec3(yaw.x * q.x + yaw.y * q.z, q.y, yaw.x * q.z - yaw.y * q.x);
}

vec3 background(vec3 d) {
  return mix(uBackLow, uBackHigh, smoothstep(-0.35, 0.55, d.y));
}

vec3 studio(vec3 r, float blur) {
  vec3 c = mix(uStudioLow, uStudioHigh, smoothstep(-0.3 - 0.3 * blur, 0.55 + 0.3 * blur, r.y));
  float band = (0.45 - 0.22 * blur) * (1.0 - smoothstep(0.0, 0.16 + 0.4 * blur, abs(r.y + 0.04)));
  c = mix(c, uBand, band * (1.0 - uDark));
  float soft = 0.2 * blur;
  float glow = smoothstep(0.93 - soft, 0.97, dot(r, normalize(vec3(-0.6, 0.6, 0.5))));
  c += mix(1.3, 0.5, uDark) * (1.0 - 0.5 * blur) * glow;
  return c;
}

float softbox(vec3 r, vec3 c, vec3 up, vec2 size, float softness) {
  float facing = dot(r, c);
  if (facing <= 0.0) return 0.0;
  vec3 side = normalize(cross(up, c));
  vec3 top = cross(c, side);
  vec2 q = abs(vec2(dot(r, side), dot(r, top)) / facing);
  vec2 inside = 1.0 - smoothstep(size - softness, size, q);
  return inside.x * inside.y;
}

vec3 lamps(vec3 r) {
  vec3 l = vec3(1.0, 0.85, 0.78) * 2.8 * softbox(r, normalize(vec3(-0.78, 0.4, -0.48)), vec3(0.0, 1.0, 0.0), vec2(0.45, 0.3), 0.1);
  l += vec3(0.84, 0.88, 1.0) * 2.4 * softbox(r, normalize(vec3(0.78, 0.4, -0.48)), vec3(0.0, 1.0, 0.0), vec2(0.45, 0.3), 0.1);
  l += vec3(1.0) * 1.8 * softbox(r, normalize(vec3(-0.2, 0.9, 0.38)), vec3(0.0, 0.0, -1.0), vec2(0.5, 0.36), 0.16);
  l += vec3(1.0, 0.93, 0.9) * 1.6 * softbox(r, normalize(vec3(0.1, 0.25, 0.97)), vec3(0.0, 1.0, 0.0), vec2(0.6, 0.1), 0.05);
  l += vec3(24.0 * pow(max(dot(r, uLight), 0.0), 1500.0));
  return l * (1.0 + 0.6 * uDark);
}

vec3 glowOn(vec3 p) {
  vec3 e = vec3(0.0);
  for (int i = 0; i < 8; i++) {
    vec3 v = fromCube(glowPlace(i)) - p;
    float d2 = dot(v, v);
    e += uGlowColors[i] * max(v.y, 0.0) * inversesqrt(d2) / (d2 + 1.2);
  }
  return e;
}

vec3 stageTopLight(vec3 p, vec3 color) {
  vec2 uv = p.xz / (2.0 * uLightExtent) + 0.5;
  vec2 texel = 1.0 / vec2(textureSize(uFloorLight, 0));
  vec3 light = texture(uFloorLight, uv).rgb * 0.4;
  light += texture(uFloorLight, uv + vec2(texel.x, texel.y)).rgb * 0.15;
  light += texture(uFloorLight, uv + vec2(-texel.x, texel.y)).rgb * 0.15;
  light += texture(uFloorLight, uv + vec2(texel.x, -texel.y)).rgb * 0.15;
  light += texture(uFloorLight, uv + vec2(-texel.x, -texel.y)).rgb * 0.15;
  float direct = mix(0.45, 0.3, uDark) * uShadow;
  return color * (1.0 - direct + direct * light * uLightScale) + glowOn(p) * uSpill;
}

vec3 floorAt(vec3 p) {
  float r2 = dot(p.xz, p.xz);
  return uFloorColor * mix(0.8, 1.0, exp(-r2 / 30.0)) + glowOn(p) * uSpill;
}

vec3 world(vec3 o, vec3 d) {
  float depth;
  vec4 stage = renderStage(o, d, depth);
  if (stage.a > 0.999) return stage.rgb;
  vec3 back = background(d) + uHalo * exp(-22.0 * (1.0 - dot(d, normalize(uCube - o))));
  if (d.y < -0.0001) {
    float t = (STAGE_FLOOR - o.y) / d.y;
    if (t > 0.0) return stage.rgb + (1.0 - stage.a) * mix(floorAt(o + d * t), back, smoothstep(24.0, 90.0, t));
  }
  return stage.rgb + (1.0 - stage.a) * back;
}

vec3 roomInside(vec3 s, vec3 sun) {
  float depth = max(HALF - max(abs(s.x), max(abs(s.y), abs(s.z))), 0.0);
  float toSun = boxExit(s, sun);
  vec3 fill = 0.5 * pow(uGlass, vec3(depth * 1.5)) * exp(-1.1 * depth);
  vec3 lit = 0.9 * pow(uGlass, vec3(toSun * 1.5)) * exp(-1.1 * toSun);
  return (fill + lit) * mix(0.48, 0.3, uDark);
}

vec3 cubeGlow(vec3 l, vec3 color) {
  vec3 a = abs(l);
  a *= a;
  float r2 = pow(a.x * a.x * a.x + a.y * a.y * a.y + a.z * a.z * a.z, 1.0 / 3.0);
  return color * exp(-r2 * 0.5 / (uGlowSize * uGlowSize));
}

float edgeness(vec3 own) {
  return 1.0 - max(abs(own.x), max(abs(own.y), abs(own.z)));
}

vec3 glassCube(vec3 o, vec3 d, float t) {
  vec3 p = o + d * t;
  bool turned;
  vec3 own = ownFrame(p, turned);
  vec3 ownNormal = boxNormal(own);
  vec3 n = ownToCube(ownNormal, turned);
  int axis = int(uMove.x + 0.5);
  vec3 inside = refract(d, n, 1.0 / IOR);
  vec3 ownInside = turned ? turnAround(inside, axis, -uMove.z) : inside;
  vec3 sunCube = toCubeDir(uLight);
  vec3 ownSun = turned ? turnAround(sunCube, axis, -uMove.z) : sunCube;
  vec3 q = p - n * 0.003;
  vec3 ownQ = own - ownNormal * 0.003;
  float chord = boxExit(ownQ, ownInside);
  vec3 glowColor = innerLight(p - ownToCube(own, turned));
  float step = chord / 4.0;
  float scattered = 1.0 - exp(-uMilk * step);
  vec3 pass = pow(uGlass, vec3(step * 1.5)) * exp(-uMilk * step);
  vec3 seen = vec3(0.0);
  vec3 through = vec3(1.0);
  for (int i = 0; i < 4; i++) {
    float along = step * (float(i) + 0.5);
    seen += through * (scattered * roomInside(ownQ + ownInside * along, ownSun) * uGlass + cubeGlow(ownQ + ownInside * along, glowColor) * step);
    through *= pass;
  }
  vec3 far = q + inside * chord;
  vec3 ownFar = boxNormal(ownQ + ownInside * chord);
  vec3 nFar = ownToCube(ownFar, turned);
  vec3 leaving = refract(inside, -nFar, IOR);
  vec3 behind = dot(leaving, leaving) > 1e-6
    ? world(fromCube(far + nFar * 0.004), fromCubeDir(leaving))
    : studio(fromCubeDir(reflect(inside, nFar)), 0.7);
  seen += through * behind * uGlass;
  seen += through * smoothstep(0.006, 0.03, edgeness(ownFar)) * mix(uGlass, vec3(1.0), 0.5) * 0.45;
  seen += smoothstep(0.0005, 0.004, edgeness(ownNormal)) * cubeGlow(own - ownNormal * 0.12, glowColor) * 0.35;
  vec3 r = fromCubeDir(reflect(d, n));
  float f = 0.04 + 0.96 * pow(1.0 - clamp(dot(-d, n), 0.0, 1.0), 5.0);
  return mix(seen, studio(r, 0.0), f) + f * lamps(r);
}

vec3 shade(vec3 origin, vec3 direction) {
  vec3 o = toCube(origin);
  vec3 d = toCubeDir(direction);
  float id;
  float t = hitCube(o, d, id);
  if (t < 0.0) return world(origin, direction);
  return glassCube(o, d, t);
}

vec3 render(vec2 uv) {
  vec2 screen = (uv - vec2(0.5, 0.45)) * vec2(uAspect, 1.0) * uViewHeight;
  vec2 yaw = vec2(cos(uYaw), sin(uYaw));
  vec2 pitch = vec2(cos(uPitch), sin(uPitch));
  vec3 origin = orbit(vec3(0.0, 0.0, uCameraDistance), yaw, pitch) + uLookAt;
  vec3 direction = normalize(orbit(vec3(screen, 0.0), yaw, pitch) + uLookAt - origin);
  vec3 color = shade(origin, direction);
  vec2 edge = (uv - vec2(0.5, 0.5)) * vec2(uAspect * 0.8, 1.0);
  color *= 1.0 - uVignette * smoothstep(0.3, 1.05, length(edge));
  color = color / (1.0 + 0.14 * max(color - 1.0, 0.0));
  return min(color, vec3(1.0));
}

float luma(vec3 c) {
  return dot(c, vec3(0.299, 0.587, 0.114));
}

void main() {
  if (uPass == 0) {
    fragColor = vec4(render(vUv), 1.0);
    return;
  }
  ivec2 size = textureSize(uDrawn, 0);
  ivec2 p = ivec2(gl_FragCoord.xy);
  vec3 c = texelFetch(uDrawn, p, 0).rgb;
  float l0 = luma(c);
  float l1 = luma(texelFetch(uDrawn, clamp(p + ivec2(1, 0), ivec2(0), size - 1), 0).rgb);
  float l2 = luma(texelFetch(uDrawn, clamp(p - ivec2(1, 0), ivec2(0), size - 1), 0).rgb);
  float l3 = luma(texelFetch(uDrawn, clamp(p + ivec2(0, 1), ivec2(0), size - 1), 0).rgb);
  float l4 = luma(texelFetch(uDrawn, clamp(p - ivec2(0, 1), ivec2(0), size - 1), 0).rgb);
  float lo = min(l0, min(min(l1, l2), min(l3, l4)));
  float hi = max(l0, max(max(l1, l2), max(l3, l4)));
  if (hi - lo < 0.07) {
    fragColor = vec4(c, 1.0);
    return;
  }
  vec2 texel = 1.0 / vec2(size);
  vec3 sum = c;
  sum += render(vUv + vec2(-0.125, -0.375) * texel);
  sum += render(vUv + vec2(0.375, -0.125) * texel);
  sum += render(vUv + vec2(0.125, 0.375) * texel);
  sum += render(vUv + vec2(-0.375, 0.125) * texel);
  fragColor = vec4(sum / 5.0, 1.0);
}
`,ut=`#version 300 es
precision highp float;
precision highp int;

in vec2 vUv;
out vec4 outColor;

uniform float uExtent;
uniform float uStageTop;
uniform float uScale;
uniform float uShadowTint;

${Ze}

const int SAMPLES = 12;
const float SUN_SIZE = 0.045;
const float COLOUR = 1.7;

vec3 throughGlass(vec3 o, vec3 d) {
  vec3 tint = vec3(1.0);
  float crossed = 0.0;
  float bright = 1.0;
  for (int e = 0; e < 3; e++) {
    float id;
    float t = hitCube(o, d, id);
    if (t < 0.0) break;
    vec3 q = o + d * t;
    bool turned;
    vec3 own = ownFrame(q, turned);
    vec3 ownD = turned ? turnAround(d, int(uMove.x + 0.5), -uMove.z) : d;
    float chord = boxExit(own, ownD);
    vec3 glow = innerLight(q + d * (0.5 * chord));
    vec3 hue = glow / max(max(glow.r, glow.g), max(glow.b, 0.001));
    tint *= mix(pow(uColors[int(id + 0.5)], vec3(COLOUR)), mix(vec3(1.0), hue, 0.7), uShadowTint);
    crossed += 1.0;
    bright *= mix(0.78, 0.98, smoothstep(0.2, 0.9, chord / (2.0 * HALF)));
    o = q + d * (chord + 0.006);
  }
  if (crossed < 0.5) return vec3(1.0);
  return pow(tint, vec3(1.0 / crossed)) * bright;
}

void main() {
  vec2 xz = (vUv * 2.0 - 1.0) * uExtent;
  vec3 o = toCube(vec3(xz.x, uStageTop, xz.y));
  vec3 L = uLight;
  vec3 u = normalize(cross(L, vec3(0.0, 1.0, 0.0)));
  vec3 v = cross(L, u);
  float turn = 6.2831853 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  vec3 sum = vec3(0.0);
  for (int k = 0; k < SAMPLES; k++) {
    float r = sqrt((float(k) + 0.5) / float(SAMPLES)) * SUN_SIZE;
    float a = float(k) * 2.39996 + turn;
    sum += throughGlass(o, toCubeDir(normalize(L + (u * cos(a) + v * sin(a)) * r)));
  }
  outColor = vec4(sum / float(SAMPLES) / uScale, 1.0);
}
`,ft=`#version 300 es
out vec2 vUv;
void main() {
  vec2 corner = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = corner;
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}
`,ne={atelier:{dark:0,back:[[.91,.86,.785],[.976,.957,.914]],floor:[.925,.882,.816],studio:[[.84,.785,.715],[.99,.972,.935]],band:[.68,.61,.53],stage:[[.68,.605,.515],[.905,.855,.77],[.44,.34,.28],[.78,.67,.56]],vignette:.24,spill:.38,halo:[.16,.11,.05]},light:{dark:0,back:[[.79,.79,.797],[.9,.9,.906]],floor:[.82,.82,.827],studio:[[.72,.725,.74],[.96,.962,.97]],band:[.5,.51,.56],stage:[[.62,.62,.632],[.82,.82,.828],[.55,.55,.565],[.74,.74,.76]],vignette:.3,spill:.3,halo:[0,0,0]},dark:{dark:.5,back:[[.14,.13,.185],[.25,.23,.31]],floor:[.18,.17,.225],studio:[[.1,.095,.13],[.45,.43,.53]],band:[.08,.075,.11],stage:[[.19,.18,.245],[.36,.34,.43],[.14,.13,.18],[.7,.68,.76]],vignette:.3,spill:.26,halo:[.09,.055,.13]}},We=(()=>{const i=[-.22,1,-.2],a=Math.hypot(...i);return i.map(g=>g/a)})(),Q=384,Ve=2.6,dt=-1.06,ht=5e6;function Ye(i){const a=i.replace("#",""),g=a.length===3?a.replace(/./g,e=>e+e):a,h=Number.parseInt(g.slice(0,6),16);return Number.isFinite(h)?[(h>>16&255)/255,(h>>8&255)/255,(h&255)/255]:[1,1,1]}function mt(i,a=1,g=1.5){const h={alpha:!1,antialias:!1,depth:!1,stencil:!1},e=i.getContext("webgl2",{...h,powerPreference:"high-performance"})||i.getContext("webgl2",h);if(!e)return null;const c=[],d=[];function y(o,f){const E=e.createShader(o);if(c.push(E),e.shaderSource(E,f),e.compileShader(E),!e.getShaderParameter(E,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(E)??"shader");return E}function x(o){const f=e.createProgram();d.push(f);const E=y(e.VERTEX_SHADER,ft),p=y(e.FRAGMENT_SHADER,o);if(e.attachShader(f,E),e.attachShader(f,p),e.linkProgram(f),!e.getProgramParameter(f,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(f)??"program");const k=new Map;return{p:f,at:C=>(k.has(C)||k.set(C,e.getUniformLocation(f,C)),k.get(C))}}function F(o){const f=e.createTexture();return e.bindTexture(e.TEXTURE_2D,f),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,o),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),f}let r,u;try{r=x(lt),u=x(ut)}catch(o){return c.forEach(f=>e.deleteShader(f)),d.forEach(f=>e.deleteProgram(f)),console.error("GlassCube: shaders failed to compile on this GPU.",o),null}e.activeTexture(e.TEXTURE0);const L=F(e.LINEAR);let O=1;e.getExtension("EXT_color_buffer_float")?e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,Q,Q,0,e.RGBA,e.HALF_FLOAT,null):(O=2,e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Q,Q,0,e.RGBA,e.UNSIGNED_BYTE,null));const I=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,I),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,L,0),e.activeTexture(e.TEXTURE1);const B=F(e.NEAREST);e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);const $=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,$),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,B,0),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram(r.p),e.uniform1i(r.at("uFloorLight"),0),e.uniform1i(r.at("uDrawn"),1),e.uniform1f(r.at("uLightExtent"),Ve),e.uniform1f(r.at("uLightScale"),O),e.uniform3fv(r.at("uLight"),We),e.useProgram(u.p),e.uniform1f(u.at("uExtent"),Ve),e.uniform1f(u.at("uStageTop"),dt),e.uniform1f(u.at("uScale"),O),e.uniform3fv(u.at("uLight"),We);const J=e.createVertexArray();e.bindVertexArray(J);let ee=Math.max(.7,Math.min(1,a)),ae=8.1;function se(){const o=Math.max(1,i.clientWidth),f=Math.max(1,i.clientHeight),E=Math.min(window.devicePixelRatio||1,g,Math.sqrt(ht/(o*f)))*ee,p=Math.max(1,Math.floor(o*E)),k=Math.max(1,Math.floor(f*E));(i.width!==p||i.height!==k)&&(i.width=p,i.height=k,e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,B),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,p,k,0,e.RGBA,e.UNSIGNED_BYTE,null),e.bindTexture(e.TEXTURE_2D,null),e.activeTexture(e.TEXTURE0));const D=o/f;ae=Math.max(8.1,8.4/D),e.useProgram(r.p),e.uniform1f(r.at("uAspect"),D)}function te(o){Math.abs(o-ee)<.01||(ee=o,se())}function ce(o){e.useProgram(r.p),e.uniform1f(r.at("uDark"),o.dark),e.uniform3fv(r.at("uBackLow"),o.back[0]),e.uniform3fv(r.at("uBackHigh"),o.back[1]),e.uniform3fv(r.at("uStudioLow"),o.studio[0]),e.uniform3fv(r.at("uStudioHigh"),o.studio[1]),e.uniform3fv(r.at("uBand"),o.band),e.uniform3fv(r.at("uFloorColor"),o.floor),e.uniform1f(r.at("uVignette"),o.vignette),e.uniform1f(r.at("uSpill"),o.spill),e.uniform3fv(r.at("uHalo"),o.halo),e.uniform3fv(r.at("uStageLow"),o.stage[0]),e.uniform3fv(r.at("uStageHigh"),o.stage[1]),e.uniform3fv(r.at("uStageLine"),o.stage[2]),e.uniform3fv(r.at("uStageShade"),o.stage[3])}const j=new Float32Array(24),W=new Float32Array(24);function V(o){const f=o.light.map(Ye),E=Ye(o.glass);for(let p=0;p<8;p++){const k=(p>>2)+(p>>1&1)+(p&1);j.set(f[k].map(D=>D*o.glow),3*p),W.set(E,3*p)}for(const p of[r,u])e.useProgram(p.p),e.uniform3fv(p.at("uGlowColors"),j),e.uniform1f(p.at("uGlowSize"),.25),e.uniform3fv(p.at("uColors"),W);e.useProgram(r.p),e.uniform3fv(r.at("uGlass"),E),e.uniform1f(r.at("uShadow"),o.shadow),e.uniform1f(r.at("uMilk"),.5*10**(1-Math.min(1,Math.max(0,o.clarity)))),e.useProgram(u.p),e.uniform1f(u.at("uShadowTint"),o.shadowTint)}function Y(o,f){e.uniform3fv(o.at("uCube"),f.centre),e.uniformMatrix3fv(o.at("uOrient"),!1,f.orient),e.uniform3fv(o.at("uMove"),f.move)}function le(o){e.isContextLost()||(e.bindFramebuffer(e.FRAMEBUFFER,I),e.viewport(0,0,Q,Q),e.useProgram(u.p),Y(u,o),e.drawArrays(e.TRIANGLES,0,3),e.viewport(0,0,i.width,i.height),e.useProgram(r.p),Y(r,o),e.uniform1f(r.at("uYaw"),o.yaw),e.uniform1f(r.at("uPitch"),o.pitch),e.uniform1f(r.at("uCameraDistance"),o.distance),e.uniform1f(r.at("uViewHeight"),ae*o.distance/17.15),e.uniform3f(r.at("uLookAt"),0,o.look,0),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,L),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,$),e.uniform1i(r.at("uPass"),0),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindTexture(e.TEXTURE_2D,B),e.uniform1i(r.at("uPass"),1),e.drawArrays(e.TRIANGLES,0,3),e.activeTexture(e.TEXTURE0))}function ue(){e.isContextLost()||(e.deleteTexture(L),e.deleteTexture(B),e.deleteFramebuffer(I),e.deleteFramebuffer($),J&&e.deleteVertexArray(J),c.forEach(o=>e.deleteShader(o)),d.forEach(o=>e.deleteProgram(o)),e.getExtension("WEBGL_lose_context")?.loseContext())}return{draw:le,resize:se,setQuality:te,setRoom:ce,setLook:V,dispose:ue}}const vt=(()=>{const i=[-Math.SQRT1_2,0,Math.SQRT1_2],a=1/Math.sqrt(3),g=Math.sqrt(2/3),h=[[0,-i[2],i[1]],[i[2],0,-i[0]],[-0,i[0],0]],e=[];for(let c=0;c<3;c++)for(let d=0;d<3;d++)e.push((c===d?a:0)+g*h[c][d]+(1-a)*i[c]*i[d]);return e})();function gt(i,a){const g=Math.cos(i),h=Math.sin(i),e=[g,0,h,0,1,0,-h,0,g];for(let c=0;c<3;c++)for(let d=0;d<3;d++){let y=0;for(let x=0;x<3;x++)y+=e[c*3+x]*vt[x*3+d];a[d*3+c]=y}return a}function pt(i){return()=>{i=i+1831565813|0;let a=Math.imul(i^i>>>15,1|i);return a=a+Math.imul(a^a>>>7,61|a)^a,((a^a>>>14)>>>0)/4294967296}}function xt(){const i=pt(11),a=.55,g=.14,h=[];let e=null,c={pause:2.2},d=0;const y=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;return x=>{if(d+=x,!c){if(!h.length){const F=2+Math.floor(i()*3);for(let r=0;r<F;r++){let u;do u={axis:Math.floor(i()*3),side:i()<.5?-1:1,dir:i()<.5?-1:1};while(e&&e.axis===u.axis&&e.side===u.side);h.push(u),e=u}h.push({pause:.8+i()*.7})}c=h.shift(),d=0}return"pause"in c?(d>=c.pause&&(c=null),[-1,0,0]):d<a?[c.axis,c.side,c.dir*(Math.PI/2)*y(d/a)]:(d>=a+g&&(c=null),[-1,0,0])}}function bt(i){if(document.documentElement.classList.contains("dark"))return!0;const a=getComputedStyle(i).backgroundColor,g=document.createElement("canvas").getContext("2d");if(g&&a&&a!=="rgba(0, 0, 0, 0)"&&a!=="transparent"){g.fillStyle=a,g.fillRect(0,0,1,1);const[h,e,c]=g.getImageData(0,0,1,1).data;return .2126*h+.7152*e+.0722*c<110}return window.matchMedia("(prefers-color-scheme: dark)").matches}const Et={distance:12.6},Ke=17.15,wt=25,Tt=b.forwardRef(function({palette:a="atelier",lightColors:g,glassColor:h,clarity:e=.46,glow:c=1.85,shadow:d=1.05,shadowTint:y=.78,autoplay:x=!0,interactive:F=!0,wheelZoom:r=!1,theme:u="atelier",initialQuality:L=1,maxDpr:O=1.5,constrainTouchZone:I=!1,onContextUnavailable:B,className:$,style:J,"aria-label":ee="Mechanical Equilibrium frosted glass cube standing on a brushed circular pedestal",...ae},se){const te=b.useRef(null),ce=b.useRef(null),j=b.useRef(null),W=b.useRef(null),V=b.useRef(()=>{}),Y=b.useRef({resetCamera:()=>{},zoomStep:()=>{}}),[le,ue]=b.useState(!1),o=b.useId(),f=b.useRef(B);f.current=B;const E=je[a]??je.atelier,p={light:g??E.light,glass:h??E.glass,glow:c,clarity:e,shadow:d,shadowTint:y},k=JSON.stringify(p),D=b.useRef(p);D.current=p;const C=b.useRef({autoplay:x,interactive:F,wheelZoom:r});return C.current={autoplay:x,interactive:F,wheelZoom:r},b.useImperativeHandle(se,()=>({resetCamera:()=>Y.current.resetCamera(),zoomStep:S=>Y.current.zoomStep(S)})),b.useEffect(()=>{const S=te.current,w=ce.current;if(!S)return;const U=document.createElement("canvas");U.setAttribute("aria-hidden","true"),U.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block",S.prepend(U);const Te=t=>{t.preventDefault(),ue(!0),f.current?.()};U.addEventListener("webglcontextlost",Te,{once:!0});const A=mt(U,L,O);if(!A){U.remove(),ue(!0),f.current?.();return}W.current=A;const ge=window.matchMedia("(prefers-reduced-motion: reduce)"),ye=()=>ge.matches||!C.current.autoplay,fe=(t,n,v)=>Math.max(n,Math.min(v,t)),Se=t=>fe(t,-.6,.025),de=t=>fe(t,9.2,wt),he={yaw:0,pitch:-.28,distance:Et.distance},m={...he},l={...he},Qe=new Float32Array(9),$e=xt();let pe=[-1,0,0],xe=0;const Ae=3;let me=Ae-1.4,H=0,be=0,G=0,P=null,ve=!0;const Je=(()=>{try{return window.self!==window.top}catch{return!0}})(),Ee=()=>{const t=fe((Ke-m.distance)/(Ke-9.2),0,1),n=!ye();A.draw({yaw:m.yaw,pitch:m.pitch,distance:m.distance,look:1.1*t*(2-t),centre:[0,1.39+(n?.045*Math.sin(xe*.6):0),0],orient:gt(-.72+(n?.09*xe:0),Qe),move:pe})};let M=Math.max(.7,Math.min(1,L));const oe=[];let K=0,re=0,_=null,Re=0,we=60,Le=0;const ke=t=>{const n=[...t].sort((v,X)=>v-X);return n[Math.floor(n.length/2)]??0},et=(t,n)=>{if(!(t>.25)){if(oe.push(t),oe.length>30&&oe.shift(),_){if(_.after.push(t),_.left-=t,_.left>0)return;ke(_.after)>_.before*.85?(M=_.from,A.setQuality(M),Re=n+we,we=Math.min(600,we*2)):Le=n+30,_=null,K=0,re=0;return}t>1/45?(K+=t,re=0):(re+=t,K=Math.max(0,K-t*.5)),K>1&&M>.7&&n>Re&&oe.length>=20?(_={from:M,before:ke(oe),left:1.5,after:[]},M=Math.max(.7,M*.8),A.setQuality(M),K=0):re>4&&M<L&&n>Le&&(M=Math.min(L,M*1.1),A.setQuality(M),re=0)}},z=new Map;let R=null,N=null;const Ce=t=>{if(G=0,document.hidden||!ve)return;if(Je&&P!==null&&t-P<10){G=requestAnimationFrame(Ce);return}const n=P===null?null:(t-P)/1e3,v=n===null?1/60:Math.min(.1,n);P=t,n!==null&&et(n,t/1e3);const X=ye();if(!R&&!N&&(me+=v),H=!X&&me>=Ae?Math.min(1,H+v/1.6):0,H>0){be+=v;const qe=H*H*(3-2*H),Xe=1-Math.exp(-v*1.8*qe);l.yaw+=.32*qe*v,l.pitch+=(-.27+.14*Math.sin(be*.62-.216)-l.pitch)*Xe,l.distance+=(15.2+3.6*Math.sin(be*.48-Math.PI/2)-l.distance)*Xe}const Ne=X||R?1:1-Math.exp(-v*22);m.yaw+=(l.yaw-m.yaw)*Ne,m.pitch+=(l.pitch-m.pitch)*Ne,m.distance+=(l.distance-m.distance)*(X||N?1:1-Math.exp(-v*14)),X?pe=[-1,0,0]:(xe+=v,pe=$e(v)),Ee();const tt=Math.abs(l.yaw-m.yaw)+Math.abs(l.pitch-m.pitch)>5e-4||Math.abs(l.distance-m.distance)>.002;!X||tt?T():P=null},T=()=>{!G&&!document.hidden&&ve&&(G=requestAnimationFrame(Ce))};V.current=T;const ie=()=>{me=0,H=0};Y.current={resetCamera:()=>{m.yaw=Math.atan2(Math.sin(m.yaw),Math.cos(m.yaw)),Object.assign(l,he),ie(),T()},zoomStep:t=>{l.distance=de(l.distance*(t==="in"?1/1.16:1.16)),ie(),T()}};const Z=()=>{const t=S.dataset.theme;if(t==="atelier")A.setRoom(ne.atelier);else if(t==="dark")A.setRoom(ne.dark);else if(t==="light")A.setRoom(ne.light);else{const n=j.current!==null&&bt(j.current);A.setRoom(n?ne.dark:ne.atelier)}T()},Me=new MutationObserver(Z);Me.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-theme"]});const Fe=window.matchMedia("(prefers-color-scheme: dark)");Fe.addEventListener("change",Z),S.addEventListener("glasscube:theme",Z);const ze=new ResizeObserver(()=>{A.resize(),Ee()});ze.observe(S);const De=new IntersectionObserver(([t])=>{ve=t.isIntersecting,P=null,ve?T():G&&(cancelAnimationFrame(G),G=0)});De.observe(S);const _e=()=>{P=null,document.hidden||T()};document.addEventListener("visibilitychange",_e),ge.addEventListener("change",T);const Oe=()=>{const[t,n]=[...z.values()];return Math.max(1,Math.hypot(t.x-n.x,t.y-n.y))},Ue=(t,n,v)=>{R={id:t,x:n,y:v,width:fe(S.clientWidth*.76,320,760)},S.dataset.dragging=""},q=t=>{if(!(t&&!z.has(t.pointerId))){for(const n of t?[t.pointerId]:[...z.keys()])z.delete(n),w?.hasPointerCapture(n)&&w.releasePointerCapture(n);if(m.yaw=l.yaw,m.pitch=l.pitch,R=null,N=null,z.size===1){const[[n,v]]=z;Ue(n,v.x,v.y)}else delete S.dataset.dragging;T()}},Ge=t=>{!C.current.interactive||t.pointerType==="mouse"&&t.button!==0||z.size>=2||!w||(ie(),w.setPointerCapture(t.pointerId),z.set(t.pointerId,{x:t.clientX,y:t.clientY}),z.size===1?(l.yaw=m.yaw,l.pitch=m.pitch,Ue(t.pointerId,t.clientX,t.clientY)):(R=null,N={span:Oe(),distance:l.distance}),T())},Pe=t=>{const n=z.get(t.pointerId);if(n){if(n.x=t.clientX,n.y=t.clientY,me=0,N){l.distance=de(N.distance*N.span/Oe()),T();return}!R||t.pointerId!==R.id||(l.yaw+=(t.clientX-R.x)*2*Math.PI/R.width,l.pitch=Se(l.pitch+(t.clientY-R.y)*.008),R.x=t.clientX,R.y=t.clientY,T())}},Ie=t=>{if(!C.current.interactive||R||t.altKey||t.ctrlKey||t.metaKey)return;const n={ArrowLeft:[-.3,0],ArrowRight:[.3,0],ArrowUp:[0,-.17],ArrowDown:[0,.17]};if(t.key==="Home")m.yaw=Math.atan2(Math.sin(m.yaw),Math.cos(m.yaw)),Object.assign(l,he);else if(["+","=","-","_"].includes(t.key)){const v=t.key==="+"||t.key==="=";l.distance=de(l.distance*(v?1/1.15:1.15))}else if(n[t.key])l.yaw+=n[t.key][0],l.pitch=Se(l.pitch+n[t.key][1]);else return;t.preventDefault(),ie(),T()},Be=t=>{if(!C.current.interactive||!C.current.wheelZoom&&!t.ctrlKey)return;const n=t.deltaMode===1?32:t.deltaMode===2?S.clientHeight:1,v=de(l.distance*Math.exp(t.deltaY*n*(t.ctrlKey?.012:.0016)));Math.abs(v-l.distance)<1e-4&&!t.ctrlKey||(t.preventDefault(),ie(),l.distance=v,T())},He=()=>q();return w?.addEventListener("pointerdown",Ge),w?.addEventListener("pointermove",Pe),w?.addEventListener("pointerup",q),w?.addEventListener("pointercancel",q),w?.addEventListener("lostpointercapture",q),w?.addEventListener("keydown",Ie),S.addEventListener("wheel",Be,{passive:!1}),window.addEventListener("blur",He),A.setLook(D.current),Z(),A.resize(),Ee(),T(),()=>{cancelAnimationFrame(G),U.removeEventListener("webglcontextlost",Te),Me.disconnect(),ze.disconnect(),De.disconnect(),Fe.removeEventListener("change",Z),ge.removeEventListener("change",T),S.removeEventListener("glasscube:theme",Z),document.removeEventListener("visibilitychange",_e),w?.removeEventListener("pointerdown",Ge),w?.removeEventListener("pointermove",Pe),w?.removeEventListener("pointerup",q),w?.removeEventListener("pointercancel",q),w?.removeEventListener("lostpointercapture",q),w?.removeEventListener("keydown",Ie),S.removeEventListener("wheel",Be),window.removeEventListener("blur",He),A.dispose(),W.current=null,V.current=()=>{},U.remove()}},[L,O]),b.useEffect(()=>{W.current?.setLook(D.current),V.current()},[k]),b.useEffect(()=>{te.current?.dispatchEvent(new Event("glasscube:theme"))},[u]),b.useEffect(()=>{V.current()},[x]),s.jsxs("div",{ref:te,"data-theme":u==="auto"?void 0:u,role:"group","aria-label":ee,className:["group relative isolate h-full min-h-80 w-full overflow-hidden select-none",$].filter(Boolean).join(" "),style:{background:u==="atelier"?"#EDE2D0":u==="dark"?"#191620":"#c9c9cc",...J},...ae,children:[s.jsx("span",{ref:j,"aria-hidden":"true",className:"bg-background pointer-events-none absolute size-0 opacity-0"}),F&&!le?s.jsx("button",{ref:ce,type:"button","data-cursor":"ORBIT","aria-label":"Inspect Mechanical Equilibrium sculpture — drag to orbit, use arrow keys or plus and minus","aria-describedby":o,className:["z-10 cursor-grab touch-none bg-transparent outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson focus-visible:ring-inset group-data-[dragging]:cursor-grabbing",I?"absolute inset-[11%] rounded-full":"absolute inset-0"].join(" ")}):null,s.jsx("p",{id:o,className:"sr-only",children:"Drag to orbit around the cube, or use the arrow keys. Pinch or press plus and minus to zoom. Home resets the view."}),le?s.jsx("p",{className:"sr-only",children:"WebGL 2 is disabled in this browser; showing illustrated fallback."}):null]})}),yt={human:{lightColors:["#B37A3A","#D9A76A","#EFE0C4","#FCF8EF"],glassColor:"#FAF4EA",clarity:.54,glow:1.68,shadow:1,shadowTint:.72,registerLabel:"Warm Sunlight · Ivory Register"},equilibrium:{lightColors:["#7A1E20","#C48B45","#E5C697","#FAF3E6"],glassColor:"#F5EFE3",clarity:.45,glow:1.88,shadow:1.08,shadowTint:.8,registerLabel:"8-Cell Counter-Turn · Poised Balance"},skeleton:{lightColors:["#5E1216","#8C1D24","#C47B48","#EBD5B8"],glassColor:"#F0E6D8",clarity:.38,glow:2.12,shadow:1.15,shadowTint:.88,registerLabel:"Crimson Core · Internal Tension"}},kt=({focusPole:i,effectiveTier:a,adaptiveProfile:g="desktop-high",maxDpr:h=[1,1.5],isCompactViewport:e=!1,prefersReducedMotion:c})=>{const d=b.useRef(null),[y,x]=b.useState(!0),[F,r]=b.useState(!1);if(F)return s.jsx(st,{focusPole:i,reducedMotion:c});const u=yt[i],L=y&&!c,O=g==="mobile-balanced"?.72:g==="mobile-high"||a==="MEDIUM"?.85:1;return s.jsxs("div",{className:"relative w-full h-full min-h-[340px] sm:min-h-[470px] select-none touch-pan-y",children:[s.jsxs("svg",{"aria-hidden":"true",viewBox:"0 0 500 500",className:"pointer-events-none absolute inset-0 z-10 w-full h-full opacity-55",fill:"none",children:[s.jsx("circle",{cx:"250",cy:"250",r:"214",stroke:"#8B6B57",strokeOpacity:"0.22",strokeWidth:"0.75",strokeDasharray:"3 9"}),s.jsx("circle",{cx:"250",cy:"250",r:"192",stroke:"#C48B45",strokeOpacity:"0.16",strokeWidth:"0.6"}),s.jsx("line",{x1:"250",y1:"22",x2:"250",y2:"38",stroke:"#7A1E20",strokeOpacity:"0.35",strokeWidth:"1"}),s.jsx("line",{x1:"250",y1:"462",x2:"250",y2:"478",stroke:"#8B6B57",strokeOpacity:"0.32",strokeWidth:"1"}),s.jsx("line",{x1:"22",y1:"250",x2:"38",y2:"250",stroke:"#8B6B57",strokeOpacity:"0.32",strokeWidth:"1"}),s.jsx("line",{x1:"462",y1:"250",x2:"478",y2:"250",stroke:"#8B6B57",strokeOpacity:"0.32",strokeWidth:"1"}),s.jsx("text",{x:"250",y:"16",textAnchor:"middle",fill:"#6E574B",fillOpacity:"0.68",fontSize:"7",fontFamily:"monospace",letterSpacing:"2",children:"0° · AXIS (1,1,1)"}),s.jsx("text",{x:"250",y:"491",textAnchor:"middle",fill:"#6E574B",fillOpacity:"0.62",fontSize:"7",fontFamily:"monospace",letterSpacing:"2",children:"180° · PEDESTAL PLANE"})]}),s.jsx("div",{className:"w-full h-full min-h-[340px] sm:min-h-[470px]",style:{WebkitMaskImage:"radial-gradient(closest-side, #000 68%, rgba(0,0,0,0.72) 86%, transparent 100%)",maskImage:"radial-gradient(closest-side, #000 68%, rgba(0,0,0,0.72) 86%, transparent 100%)"},children:s.jsx(Tt,{ref:d,theme:"atelier",palette:"atelier",lightColors:u.lightColors,glassColor:u.glassColor,clarity:u.clarity,glow:u.glow,shadow:u.shadow,shadowTint:u.shadowTint,autoplay:L,interactive:!0,wheelZoom:!1,initialQuality:O,maxDpr:h[1],constrainTouchZone:e,onContextUnavailable:()=>r(!0),"aria-label":`Mechanical Equilibrium frosted ivory glass cube sculpture set to ${i} light register. Drag to orbit, or use arrow keys, plus, minus, and Home.`,className:"w-full h-full min-h-[340px] sm:min-h-[470px] cursor-grab active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson/70"})}),s.jsxs("div",{className:"pointer-events-none absolute top-2.5 left-2.5 sm:top-4 sm:left-4 z-20 space-y-0.5",children:[s.jsx("p",{className:"font-mono text-[8.5px] sm:text-[9px] uppercase tracking-[0.22em] text-human-taupe/85",children:"Installation IV · Frosted Glass"}),s.jsx("p",{className:"font-mono text-[8.5px] sm:text-[9px] uppercase tracking-[0.16em] text-brand-crimson/85",children:u.registerLabel})]}),s.jsx("p",{className:"pointer-events-none hidden sm:block absolute bottom-4 left-4 z-20 font-mono text-[9px] uppercase tracking-[0.2em] text-human-taupe/75",children:"Drag to Orbit · Page Scroll Unlocked"}),s.jsx("p",{className:"pointer-events-none sm:hidden absolute bottom-3 left-2.5 z-20 font-mono text-[8px] uppercase tracking-[0.15em] text-human-taupe/75",children:"Drag Cube · Pinch"}),s.jsxs("div",{role:"toolbar","aria-label":"Glass cube sculpture camera controls",className:"absolute bottom-2.5 right-2.5 sm:bottom-3.5 sm:right-3.5 z-20 inline-flex items-center gap-1 rounded-full border border-human-sand/85 bg-human-bone-white/85 backdrop-blur-[2px] px-1.5 py-1 shadow-sm",children:[s.jsx("button",{type:"button",onClick:()=>d.current?.zoomStep("out"),"aria-label":"Zoom out sculpture",title:"Zoom out (−)",className:"p-1.5 rounded-full text-human-ink/80 hover:text-brand-crimson hover:bg-human-parchment/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson",children:s.jsx(ot,{size:12})}),s.jsx("button",{type:"button",onClick:()=>d.current?.zoomStep("in"),"aria-label":"Zoom in sculpture",title:"Zoom in (+)",className:"p-1.5 rounded-full text-human-ink/80 hover:text-brand-crimson hover:bg-human-parchment/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson",children:s.jsx(rt,{size:12})}),s.jsx("button",{type:"button",onClick:()=>d.current?.resetCamera(),"aria-label":"Reset camera framing",title:"Reset framing (Home)",className:"p-1.5 rounded-full text-human-ink/80 hover:text-brand-crimson hover:bg-human-parchment/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson",children:s.jsx(it,{size:12})}),!c&&s.jsx("button",{type:"button",onClick:()=>x(I=>!I),"aria-pressed":y,"aria-label":y?"Pause autonomous cube rotation":"Resume autonomous cube rotation",title:y?"Pause autonomous turns":"Resume autonomous turns",className:"p-1.5 rounded-full text-human-ink/80 hover:text-brand-crimson hover:bg-human-parchment/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson",children:y?s.jsx(nt,{size:12}):s.jsx(at,{size:12})})]})]})};export{kt as default};
