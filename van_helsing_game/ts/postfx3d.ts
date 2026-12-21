import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";

const GothicGradingShader = {
  uniforms: {
    tDiffuse: { value: null as THREE.Texture | null },
    uHurt: { value: 0.0 },
    uReflex: { value: 0.0 },
    uVignette: { value: 0.42 },
    uExposure: { value: 1.06 },
    uMonochrome: { value: 0.0 },
    uTime: { value: 0.0 }
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float uHurt;
    uniform float uReflex;
    uniform float uVignette;
    uniform float uExposure;
    uniform float uMonochrome;
    uniform float uTime;
    varying vec2 vUv;

    void main() {
      vec4 tex = texture2D(tDiffuse, vUv);
      vec3 col = tex.rgb * uExposure;

      // Filmic gothic shadow-blue / silver highlight split toning
      float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
      vec3 shadowTint = vec3(0.88, 0.94, 1.08);
      vec3 highlightTint = vec3(1.04, 1.01, 0.96);
      col *= mix(shadowTint, highlightTint, smoothstep(0.15, 0.78, luma));

      // Gentle filmic S-curve contrast boost
      col = mix(col, smoothstep(0.0, 1.0, col), 0.16);

      // Hunter Reflex (Perfect Dodge slow-motion) silver-cyan edge focus
      if (uReflex > 0.01) {
        vec3 reflexCol = mix(vec3(luma), col * vec3(0.82, 1.04, 1.18), 0.55);
        col = mix(col, reflexCol, uReflex * 0.75);
      }

      // Optional 1887 monochrome silver-nitrate film grain filter
      if (uMonochrome > 0.01) {
        float grain = fract(sin(dot(vUv * 512.0 + uTime * 31.0, vec2(12.9898, 78.233))) * 43758.5453);
        vec3 mono = vec3(clamp(luma * 1.12 + (grain - 0.5) * 0.06, 0.0, 1.0));
        col = mix(col, mono, uMonochrome);
      }

      // Atmospheric gothic vignette + crimson hurt edge pulse
      vec2 centered = vUv - vec2(0.5);
      float dist = length(centered);
      float vig = smoothstep(0.32, 0.88, dist);
      col *= 1.0 - vig * uVignette;

      if (uHurt > 0.01) {
        float hurtEdge = smoothstep(0.24, 0.78, dist) * uHurt;
        col = mix(col, vec3(0.72, 0.06, 0.09), clamp(hurtEdge * 0.65, 0.0, 0.65));
      }

      gl_FragColor = vec4(clamp(col, 0.0, 1.0), tex.a);
    }
  `
};

export interface PostFxFrameState {
  hurtFlash: number;
  reflexStrength: number;
  bloomBoost: number;
  monochrome: number;
  elapsed: number;
  reducedMotion: boolean;
}

/**
 * V2 Three.js EffectComposer post-processing pipeline:
 * RenderPass -> UnrealBloomPass -> GothicGradingShaderPass.
 * Degrades cleanly to no-op in headless Node tests.
 */
export class VanHelsingPostFx3D {
  readonly enabled: boolean;
  private composer: EffectComposer | null = null;
  private bloomPass: UnrealBloomPass | null = null;
  private gradingPass: ShaderPass | null = null;

  constructor(
    renderer: THREE.WebGLRenderer | null,
    scene: THREE.Scene,
    camera: THREE.PerspectiveCamera
  ) {
    if (!renderer) {
      this.enabled = false;
      return;
    }
    try {
      const size = new THREE.Vector2(1280, 720);
      renderer.getSize(size);
      const w = Math.max(1, Math.floor(size.x || 1280));
      const h = Math.max(1, Math.floor(size.y || 720));

      const composer = new EffectComposer(renderer);
      const renderPass = new RenderPass(scene, camera);
      const bloomPass = new UnrealBloomPass(new THREE.Vector2(w, h), 0.44, 0.55, 0.78);
      const gradingPass = new ShaderPass(GothicGradingShader);

      composer.addPass(renderPass);
      composer.addPass(bloomPass);
      composer.addPass(gradingPass);

      this.composer = composer;
      this.bloomPass = bloomPass;
      this.gradingPass = gradingPass;
      this.enabled = true;
    } catch {
      this.composer = null;
      this.enabled = false;
    }
  }

  resize(width: number, height: number): void {
    if (!this.composer || !this.bloomPass) {
      return;
    }
    const w = Math.max(1, Math.floor(width));
    const h = Math.max(1, Math.floor(height));
    this.composer.setSize(w, h);
    this.bloomPass.setSize(w, h);
  }

  render(state: PostFxFrameState): boolean {
    if (!this.composer || !this.bloomPass || !this.gradingPass) {
      return false;
    }
    const baseBloom = state.reducedMotion ? 0.28 : 0.44;
    this.bloomPass.strength = baseBloom + Math.min(0.55, state.bloomBoost * 0.48);

    const u = this.gradingPass.uniforms;
    u.uHurt.value = state.reducedMotion ? state.hurtFlash * 0.35 : state.hurtFlash;
    u.uReflex.value = state.reflexStrength;
    u.uMonochrome.value = state.monochrome;
    u.uTime.value = state.elapsed;

    this.composer.render();
    return true;
  }
}
