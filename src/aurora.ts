// The hero's light field: a small WebGL shader (noise folded into itself) in night blue, violet and a Lagos-sunset amber.
// It drifts on its own and leans toward the pointer. It runs only on a real graphics chip (never on software rendering,
// where it would cost the processor), draws at low resolution because soft light needs no more, runs at 30 frames
// a second on phones, and stops whenever it is off screen or the tab is hidden. Without it the CSS gradient stays.

const vertex = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";

const fragment = (octaves: number) => `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
#define OCT ${octaves}
uniform vec2 r;
uniform float t;
uniform vec2 m;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;mat2 R=mat2(.8,.6,-.6,.8);
  for(int i=0;i<OCT;i++){v+=a*n(p);p=R*p*2.03+vec2(3.1,1.7);a*=.5;}return v;}
void main(){
  vec2 uv=gl_FragCoord.xy/r;
  vec2 p=(gl_FragCoord.xy-.5*r)/r.y*1.35;
  vec2 k=(m-.5)*vec2(r.x/r.y,1.)*1.35;
  float s=t*.035;
  vec2 q=vec2(fbm(p+vec2(0.,s)),fbm(p+vec2(5.2,1.3)-s));
  vec2 w=vec2(fbm(p+2.4*q+vec2(1.7,9.2)+.4*s+.25*k),fbm(p+2.4*q+vec2(8.3,2.8)-.3*s));
  float f=fbm(p+2.2*w);
  float g=exp(-2.2*dot(p-k,p-k));
  vec3 ink=vec3(.027,.027,.047);
  vec3 c=mix(ink,vec3(.075,.07,.24),smoothstep(.2,.9,f));
  c=mix(c,vec3(.40,.27,.98),smoothstep(.5,1.,f*length(w))*.6);
  c=mix(c,vec3(1.,.52,.28),smoothstep(.5,1.,f*q.y*1.55)*.58);
  c+=vec3(.55,.32,.95)*g*f*.18;
  c*=.35+.65*smoothstep(.0,.85,uv.y);
  c=mix(c,ink,smoothstep(.45,1.25,length((uv-vec2(.7,.72))*vec2(1.,1.2))));
  gl_FragColor=vec4(c,1.);
}`;

export function aurora(canvas: HTMLCanvasElement, fine: boolean) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: "low-power", failIfMajorPerformanceCaveat: true });
  if (!gl) return;
  // a software renderer draws on the processor: the light field is not worth that
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  if (/swiftshader|llvmpipe|softpipe|software|basic render/i.test(String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER)))) return;

  const compile = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, vertex));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fragment(fine ? 5 : 4)));
  gl.linkProgram(prog);

  // wait for the shader without blocking the page, where the browser allows it
  const parallel = gl.getExtension("KHR_parallel_shader_compile");
  const whenLinked = () => {
    if (parallel && !gl.getProgramParameter(prog, parallel.COMPLETION_STATUS_KHR)) { setTimeout(whenLinked, 50); return; }
    if (gl.getProgramParameter(prog, gl.LINK_STATUS)) begin();
  };
  whenLinked();

  function begin() {
    gl!.useProgram(prog);
    gl!.bindBuffer(gl!.ARRAY_BUFFER, gl!.createBuffer());
    gl!.bufferData(gl!.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl!.STATIC_DRAW); // one triangle over the canvas
    const at = gl!.getAttribLocation(prog, "p");
    gl!.enableVertexAttribArray(at);
    gl!.vertexAttribPointer(at, 2, gl!.FLOAT, false, 0, 0);
    const uR = gl!.getUniformLocation(prog, "r"), uT = gl!.getUniformLocation(prog, "t"), uM = gl!.getUniformLocation(prog, "m");

    const scale = fine ? 0.5 : 0.32;
    let w = 0, h = 0;
    const fit = () => {
      w = Math.max(1, Math.round(canvas.clientWidth * scale)); h = Math.max(1, Math.round(canvas.clientHeight * scale));
      canvas.width = w; canvas.height = h; gl!.viewport(0, 0, w, h);
    };
    fit();
    new ResizeObserver(fit).observe(canvas);

    const at0 = { x: 0.72, y: 0.62 }, aim = { x: 0.72, y: 0.62 };
    if (fine) addEventListener("pointermove", (e) => {
      const r = canvas.getBoundingClientRect();
      aim.x = (e.clientX - r.left) / r.width;
      aim.y = 1 - (e.clientY - r.top) / r.height;
    }, { passive: true });

    let raf = 0, last = 0, onScreen = true;
    const born = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!fine && now - last < 32) return;
      last = now;
      if (!fine) { aim.x = 0.6 + 0.25 * Math.sin(now / 5200); aim.y = 0.62 + 0.18 * Math.cos(now / 6400); }
      at0.x += (aim.x - at0.x) * 0.035;
      at0.y += (aim.y - at0.y) * 0.035;
      gl!.uniform2f(uR, w, h);
      gl!.uniform1f(uT, (now - born) / 1000);
      gl!.uniform2f(uM, at0.x, at0.y);
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);
      if (!canvas.hasAttribute("data-on")) canvas.setAttribute("data-on", "");
    };
    const run = () => { if (!raf && onScreen && !document.hidden) raf = requestAnimationFrame(frame); };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };

    new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; if (onScreen) run(); else stop(); }).observe(canvas);
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : run()));
    canvas.addEventListener("webglcontextlost", stop);
    run();
  }
}
