import * as T from "three";

// Only registered light sources contribute. A small additive pass spreads their
// energy, sampling scene depth at each source to keep walls opaque.
export class FestivalBloom {
  private readonly base = new T.WebGLRenderTarget(1, 1, {
    depthTexture: new T.DepthTexture(1, 1), samples: 0, type: T.HalfFloatType
  });
  private readonly glow = new T.WebGLRenderTarget(1, 1, { depthBuffer: false });
  private readonly quad = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({
    uniforms: { base: { value: this.base.texture }, glow: { value: this.glow.texture } },
    vertexShader: 'varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `
      varying vec2 vUv;
      uniform sampler2D base, glow;
      void main() {
        gl_FragColor=vec4(texture2D(base,vUv).rgb+texture2D(glow,vUv).rgb,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    depthTest: false, depthWrite: false
  }));
  private readonly camera = new T.Camera();
  private readonly mask = new T.BufferGeometry();
  private readonly centers = new T.BufferAttribute(new Float32Array(256 * 3), 3);
  private readonly colors = new T.BufferAttribute(new Float32Array(256 * 4), 4);
  private readonly lights = new T.Points(this.mask, new T.ShaderMaterial({
    uniforms: { depthMap: { value: this.base.depthTexture }, height: {value: 1} },
    vertexShader: `
      uniform sampler2D depthMap;
      uniform float height;
      attribute vec4 lightTint;
      varying vec3 tint;
      void main(){
        vec4 eye=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*eye;
        vec2 center=.5+.5*gl_Position.xy/gl_Position.w;
        eye.z+=min(.6,lightTint.w*.22);
        vec4 front=projectionMatrix*eye;
        float z=texture2D(depthMap,center).r;
        tint=lightTint.xyz*step(.5+.5*front.z/front.w,z)*(1.-smoothstep(3.,60.,gl_Position.w));
        gl_PointSize=clamp(height*lightTint.w*projectionMatrix[1][1]/max(1.,gl_Position.w),2.,160.);
      }`,
    fragmentShader: `
      varying vec3 tint;
      void main(){
        vec2 p=gl_PointCoord-.5;
        gl_FragColor=vec4(tint*max(0.,exp(-22.*dot(p,p))-.005),1.);
      }`,
    transparent: true, blending: T.AdditiveBlending, depthTest: false, depthWrite: false
  }));
  private readonly size = new T.Vector2();
  private readonly pos = new T.Vector3();
  private readonly clear = new T.Color();

  constructor(samples: number) {
    this.base.samples = samples;
    this.mask.setAttribute("position", this.centers);
    this.mask.setAttribute("lightTint", this.colors);
    this.lights.frustumCulled = false;
    this.quad.frustumCulled = false;
  }

  render(r: T.WebGLRenderer, scene: T.Scene, camera: T.Camera, halos: T.Sprite[]): void {
    r.getDrawingBufferSize(this.size);
    this.base.setSize(this.size.x, this.size.y);
    this.glow.setSize(Math.ceil(this.size.x / 3), Math.ceil(this.size.y / 3));
    this.lights.material.uniforms.height.value = this.glow.height;
    r.getClearColor(this.clear);
    const alpha = r.getClearAlpha();
    try {
      r.setRenderTarget(this.base);
      r.render(scene, camera);
      let count = 0;
      for (const sprite of halos) {
        let active = sprite.visible;
        for (let obj = sprite.parent; active && obj; obj = obj.parent) active = obj.visible;
        if (!active || sprite.material.opacity <= 0 || count === this.centers.count) continue;
        this.pos.setFromMatrixPosition(sprite.matrixWorld);
        if (this.pos.distanceToSquared(camera.position) > 3600) continue;
        const c = sprite.material.color, gain = sprite.material.opacity * 0.57;
        this.centers.setXYZ(count, this.pos.x, this.pos.y, this.pos.z);
        this.pos.setFromMatrixScale(sprite.matrixWorld);
        this.colors.setXYZW(count++, c.r*gain, c.g*gain, c.b*gain, this.pos.x);
      }
      this.mask.setDrawRange(0, count);
      this.centers.needsUpdate = this.colors.needsUpdate = true;
      r.setRenderTarget(this.glow);
      r.setClearColor(0, 0);
      r.render(this.lights, camera);
      r.setRenderTarget(null);
      r.render(this.quad, this.camera);
    } finally {
      r.setRenderTarget(null);
      r.setClearColor(this.clear, alpha);
    }
  }

  dispose(): void {
    this.base.dispose();
    this.glow.dispose();
    this.quad.geometry.dispose();
    this.quad.material.dispose();
    this.mask.dispose();
    this.lights.material.dispose();
  }
}
