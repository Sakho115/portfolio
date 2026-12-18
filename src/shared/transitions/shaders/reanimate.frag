precision mediump float;

varying vec2 vUv;

uniform sampler2D uFieldTex;
uniform float uProgress;
uniform float uTime;
uniform vec2 uOrigin;
uniform vec2 uResolution;

float hash21(vec2 p) {
  p = fract(p * vec2(234.12, 519.73));
  p += dot(p, p + 34.45);
  return fract(p.x * p.y);
}

float noise2D(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm2(vec2 p) {
  return 0.6 * noise2D(p) + 0.4 * noise2D(p * 2.13 + vec2(9.2, 14.8));
}

void main() {
  float aspect = uResolution.x / max(1.0, uResolution.y);
  float fieldVal = texture2D(uFieldTex, vUv).r;

  // Distinct reverse metaphor: wind-swept obsidian ash fracture blooming into warm daylight
  vec2 flowUv = vec2(vUv.x * aspect, vUv.y);
  float mist = fbm2(flowUv * 7.2 + vec2(uProgress * 1.4, -uTime * 0.35));
  float ashGrains = noise2D(flowUv * 32.0 + vec2(uTime * 0.9, uTime * 0.25));

  float threshold = fieldVal + (mist - 0.5) * 0.06;
  float front = -0.09 + uProgress * 1.18;
  float delta = threshold - front;

  float dissolveRim = 1.0 - smoothstep(0.0, 0.068, abs(delta - 0.012));
  float daylightWash = smoothstep(-0.08, 0.04, delta) * (1.0 - smoothstep(0.04, 0.16, delta));
  float glint = smoothstep(0.74, 0.95, ashGrains) * dissolveRim;

  vec3 colMoonMist = vec3(0.725, 0.745, 0.788);   // #B9BEC9 moonlight
  vec3 colBoneParchment = vec3(0.976, 0.957, 0.914); // #F9F4E9 bone white
  vec3 colRoseTint = vec3(0.635, 0.424, 0.447);   // #A26C72 muted rose
  vec3 colWarmSun = vec3(1.0, 0.87, 0.62);        // warm sunlight

  vec3 color = mix(colMoonMist, colRoseTint, smoothstep(0.25, 0.85, uProgress));
  color = mix(color, colBoneParchment, clamp(dissolveRim * 0.82, 0.0, 1.0));
  color += colWarmSun * daylightWash * 0.52;
  color += colBoneParchment * glint * 0.6;

  float endpointFade = smoothstep(0.0, 0.05, uProgress) * (1.0 - smoothstep(0.94, 1.0, uProgress));
  float alpha = clamp((dissolveRim * 0.86 + daylightWash * 0.45) * endpointFade, 0.0, 1.0);

  gl_FragColor = vec4(color, alpha);
}
