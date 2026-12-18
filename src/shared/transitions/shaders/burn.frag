precision mediump float;

varying vec2 vUv;

uniform sampler2D uFieldTex;
uniform float uProgress;
uniform float uTime;
uniform float uBlueFlare;
uniform vec2 uOrigin;
uniform vec2 uResolution;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise2D(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

// 3-octave FBM kept lightweight for mobile/integrated GPU budgets
float fbm3(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 3; i++) {
    v += a * noise2D(p);
    p = p * 2.04 + vec2(17.1, 31.7);
    a *= 0.5;
  }
  return v;
}

void main() {
  float aspect = uResolution.x / max(1.0, uResolution.y);
  float fieldVal = texture2D(uFieldTex, vUv).r;

  // High-frequency organic parchment burn & rising thermal plume
  vec2 flowUv = vec2(vUv.x * aspect, vUv.y);
  float flameDetail = fbm3(flowUv * 9.5 + vec2(0.0, uTime * 0.55));
  float fineCinder = noise2D(flowUv * 28.0 - vec2(uTime * 0.4, uTime * 1.15));

  float threshold = fieldVal + (flameDetail - 0.5) * 0.055;
  float front = -0.09 + uProgress * 1.18;
  float delta = threshold - front;

  // Charred paper crust + crimson blood ignite + bright ember core
  float charOuter = smoothstep(-0.025, 0.015, delta) * (1.0 - smoothstep(0.045, 0.125, delta));
  float emberCore = 1.0 - smoothstep(0.0, 0.038, abs(delta - 0.012));
  float sparks = smoothstep(0.76, 0.96, fineCinder) * emberCore;

  // Subtle heat distortion halo ahead of fire front
  float heatVeil = smoothstep(0.01, 0.09, delta) * (1.0 - smoothstep(0.09, 0.21, delta)) * flameDetail * 0.36;

  vec3 colSoot = vec3(0.06, 0.03, 0.035);
  vec3 colBloodCrimson = vec3(0.478, 0.118, 0.125); // #7A1E20
  vec3 colBrightCrimson = vec3(0.66, 0.157, 0.169); // #A8282B
  vec3 colEmber = vec3(1.0, 0.43, 0.18);
  vec3 colWhiteHot = vec3(1.0, 0.82, 0.52);

  vec3 color = mix(colSoot, colBloodCrimson, smoothstep(0.25, 0.72, charOuter));
  color = mix(color, colBrightCrimson, clamp(emberCore * 0.85, 0.0, 1.0));
  color += colEmber * emberCore * (0.65 + 0.65 * flameDetail);
  color += colWhiteHot * sparks * 0.85;
  color += colSoot * heatVeil;

  // Pinpoint #38BDF8 identity spark right as Skeleton World finishes emerging
  vec2 flarePos = vec2(mix(uOrigin.x, 0.68, 0.55), mix(uOrigin.y, 0.34, 0.55));
  float flareDist = length((vUv - flarePos) * vec2(aspect, 1.0));
  float blueSpark = exp(-flareDist * 6.5) * uBlueFlare;
  color += vec3(0.22, 0.74, 0.97) * blueSpark * 0.85;

  float edgeVisibility = clamp(charOuter * 0.92 + emberCore * 0.98 + heatVeil + blueSpark * 0.5, 0.0, 1.0);
  // Ensure clean fade-in/out at extreme endpoints of timeline
  float endpointFade = smoothstep(0.0, 0.04, uProgress) * (1.0 - smoothstep(0.95, 1.0, uProgress));
  float alpha = clamp(edgeVisibility * endpointFade + blueSpark * 0.55, 0.0, 1.0);

  gl_FragColor = vec4(color, alpha);
}
