attribute vec2 aPosition;
varying vec2 vUv;

void main() {
  // Align WebGL clip-space quads with top-left (0,0) DOM viewport coordinates
  vUv = vec2(aPosition.x * 0.5 + 0.5, 0.5 - aPosition.y * 0.5);
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
