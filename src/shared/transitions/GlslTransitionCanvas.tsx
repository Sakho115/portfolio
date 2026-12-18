import React, { useEffect, useRef } from 'react';
import { useExperienceStore } from '../state/experienceStore';
import { BurnFieldData } from './burnFieldGenerator';
import vertSource from './shaders/transition.vert';
import burnFragSource from './shaders/burn.frag';
import reanimateFragSource from './shaders/reanimate.frag';

export interface GlslTransitionCanvasProps {
  field: BurnFieldData;
  kind: 'burn' | 'ash-dissolve';
  originX: number;
  originY: number;
  onWebglUnavailable: () => void;
}

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

/**
 * Lightweight standalone WebGL GLSL overlay for DualWorldCompositor.
 * Renders crisp 60fps FBM flame embers & heat distortion ('burn') or lunar-to-sunlight
 * cellular ash dissolution ('ash-dissolve') using Vite-inlined .vert/.frag shaders,
 * synchronized pixel-for-pixel with the DOM mask field.
 */
export const GlslTransitionCanvas: React.FC<GlslTransitionCanvasProps> = ({
  field,
  kind,
  originX,
  originY,
  onWebglUnavailable,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      onWebglUnavailable();
      return;
    }

    const gl = canvas.getContext('webgl', {
      alpha: true,
      premultipliedAlpha: false,
      antialias: false,
      depth: false,
      stencil: false,
    });

    if (!gl) {
      onWebglUnavailable();
      return;
    }

    const vertShader = compileShader(gl, gl.VERTEX_SHADER, vertSource);
    const fragShader = compileShader(
      gl,
      gl.FRAGMENT_SHADER,
      kind === 'burn' ? burnFragSource : reanimateFragSource
    );

    if (!vertShader || !fragShader) {
      if (vertShader) gl.deleteShader(vertShader);
      if (fragShader) gl.deleteShader(fragShader);
      onWebglUnavailable();
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vertShader);
      gl.deleteShader(fragShader);
      onWebglUnavailable();
      return;
    }

    gl.attachShader(program, vertShader);
    gl.attachShader(program, fragShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vertShader);
      gl.deleteShader(fragShader);
      onWebglUnavailable();
      return;
    }

    gl.useProgram(program);

    // Fullscreen clip-space triangle strip quad
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'aPosition');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    // Upload deterministic spatial orderMap field once into an R8/LUMINANCE texture
    const fieldBytes = new Uint8Array(field.orderMap.length);
    for (let i = 0; i < field.orderMap.length; i++) {
      fieldBytes[i] = Math.min(255, Math.max(0, Math.round(field.orderMap[i] * 255)));
    }

    const fieldTex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, fieldTex);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.LUMINANCE,
      field.width,
      field.height,
      0,
      gl.LUMINANCE,
      gl.UNSIGNED_BYTE,
      fieldBytes
    );

    const uFieldTex = gl.getUniformLocation(program, 'uFieldTex');
    const uProgress = gl.getUniformLocation(program, 'uProgress');
    const uTime = gl.getUniformLocation(program, 'uTime');
    const uBlueFlare = gl.getUniformLocation(program, 'uBlueFlare');
    const uOrigin = gl.getUniformLocation(program, 'uOrigin');
    const uResolution = gl.getUniformLocation(program, 'uResolution');

    gl.uniform1i(uFieldTex, 0);
    gl.uniform2f(uOrigin, originX, originY);

    const resize = () => {
      const store = useExperienceStore.getState();
      const capDpr =
        store.adaptiveProfile === 'desktop-high'
          ? 1.5
          : store.adaptiveProfile === 'mobile-high'
          ? 1.35
          : 1.0;
      const dpr = Math.min(window.devicePixelRatio || 1, capDpr);
      const w = Math.round(window.innerWidth * dpr);
      const h = Math.round(window.innerHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
        gl.uniform2f(uResolution, w, h);
      }
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    const startTime = performance.now();
    let rafId = 0;

    const draw = (now: number) => {
      const store = useExperienceStore.getState();
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.uniform1f(uProgress, store.transitionProgress);
      gl.uniform1f(uTime, (now - startTime) * 0.001);
      if (uBlueFlare) gl.uniform1f(uBlueFlare, store.blueFlareIntensity);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      if (store.transitionActive) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      if (fieldTex) gl.deleteTexture(fieldTex);
      if (buffer) gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertShader);
      gl.deleteShader(fragShader);
    };
  }, [field, kind, originX, originY, onWebglUnavailable]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[25] w-full h-full pointer-events-none"
    />
  );
};
