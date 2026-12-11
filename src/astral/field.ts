const VERT = `attribute vec2 a;
void main(){ gl_Position = vec4(a, 0.0, 1.0); }`;

const FRAG = `precision highp float;
uniform vec2 u_res;
uniform vec2 u_mouse;
uniform float u_time;
uniform float u_scroll;
uniform float u_strength;

float hash(vec2 p){
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 x){
  vec2 i = floor(x);
  vec2 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

void main(){
  vec2 uv = gl_FragCoord.xy / u_res.xy;
  vec2 aspect = vec2(u_res.x / max(u_res.y, 1.0), 1.0);
  vec2 p = (uv - 0.5) * aspect;
  vec2 m = (u_mouse - 0.5) * aspect;
  vec2 d = p - m;
  float dist = length(d);
  float bend = u_strength * 0.075 / (dist * dist + 0.05);
  p -= d * bend;
  float ang = u_time * 0.02;
  float cs = cos(ang);
  float sn = sin(ang);
  p = mat2(cs, -sn, sn, cs) * p;
  p.y += u_scroll * 0.45;

  vec3 col = vec3(0.027, 0.027, 0.031);
  float dust = noise(p * 1.35 + vec2(u_time * 0.035, -u_scroll));
  dust += 0.55 * noise(p * 2.7 - vec2(u_time * 0.05, 0.15));
  float lane = smoothstep(0.58, 0.86, dust);
  col += vec3(0.788, 0.522, 0.290) * lane * 0.09;
  col += vec3(0.957, 0.937, 0.894) * lane * 0.035;

  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    float scale = 26.0 + fi * 34.0;
    vec2 g = p * scale + vec2(u_time * (0.012 + fi * 0.008), fi * 3.0);
    vec2 id = floor(g);
    vec2 f = fract(g) - 0.5;
    float n = hash(id + fi * 17.0);
    float show = step(0.84 - fi * 0.025, n);
    float size = 0.018 + n * 0.04;
    float tw = 0.62 + 0.38 * sin(u_time * (0.7 + n * 2.4) + n * 30.0);
    float body = smoothstep(size, 0.0, length(f));
    float halo = smoothstep(size * 5.0, size, length(f)) * 0.22;
    float warm = step(0.965, n);
    vec3 tint = mix(vec3(0.957, 0.937, 0.894), vec3(0.788, 0.522, 0.290), warm);
    col += tint * show * (body + halo) * tw * (0.45 + fi * 0.22);
  }

  float vignette = smoothstep(1.05, 0.28, length((uv - 0.5) * vec2(1.08, 1.18)));
  col *= mix(0.42, 1.0, vignette);
  gl_FragColor = vec4(col, 1.0);
}`;

let shaderError = "";

function makeShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) {
    shaderError = "no shader";
    return null;
  }
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    shaderError = gl.getShaderInfoLog(shader) ?? "compile failed";
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function mountField(canvas: HTMLCanvasElement, reduceMotion: boolean) {
  const gl = canvas.getContext("webgl", {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    preserveDrawingBuffer: true,
    powerPreference: "high-performance",
  });
  if (!gl) {
    canvas.dataset.fallback = "1";
    return () => {};
  }

  const vertex = makeShader(gl, gl.VERTEX_SHADER, VERT);
  const fragment = makeShader(gl, gl.FRAGMENT_SHADER, FRAG);
  if (!vertex || !fragment) {
    canvas.dataset.fallback = "1";
    canvas.dataset.gl = shaderError;
    return () => {};
  }

  const program = gl.createProgram();
  if (!program) {
    canvas.dataset.fallback = "1";
    return () => {};
  }
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    canvas.dataset.fallback = "1";
    canvas.dataset.gl = gl.getProgramInfoLog(program) ?? "link failed";
    return () => {};
  }

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  gl.useProgram(program);

  const uRes = gl.getUniformLocation(program, "u_res");
  const uMouse = gl.getUniformLocation(program, "u_mouse");
  const uTime = gl.getUniformLocation(program, "u_time");
  const uScroll = gl.getUniformLocation(program, "u_scroll");
  const uStrength = gl.getUniformLocation(program, "u_strength");

  let mouseX = 0.5;
  let mouseY = 0.62;
  let targetX = 0.5;
  let targetY = 0.62;
  let running = true;
  let frame = 0;
  const started = performance.now();

  const draw = (now: number) => {
    if (!running) return;
    const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 760 ? 1.25 : 1.5);
    const width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
    const height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }
    mouseX += (targetX - mouseX) * (reduceMotion ? 1 : 0.055);
    mouseY += (targetY - mouseY) * (reduceMotion ? 1 : 0.055);
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const scroll = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform2f(uMouse, mouseX, mouseY);
    gl.uniform1f(uTime, reduceMotion ? 12 : (now - started) / 1000);
    gl.uniform1f(uScroll, scroll);
    gl.uniform1f(uStrength, reduceMotion ? 0.35 : 1);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!reduceMotion && !document.hidden) frame = requestAnimationFrame(draw);
  };

  const onPointer = (event: PointerEvent) => {
    targetX = event.clientX / Math.max(window.innerWidth, 1);
    targetY = 1 - event.clientY / Math.max(window.innerHeight, 1);
    if (reduceMotion || document.hidden) frame = requestAnimationFrame(draw);
  };

  const onScroll = () => {
    if (reduceMotion || document.hidden) frame = requestAnimationFrame(draw);
  };

  const onVisibility = () => {
    if (!document.hidden && running && !reduceMotion) frame = requestAnimationFrame(draw);
  };

  window.addEventListener("pointermove", onPointer, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("visibilitychange", onVisibility);
  frame = requestAnimationFrame(draw);

  return () => {
    running = false;
    cancelAnimationFrame(frame);
    window.removeEventListener("pointermove", onPointer);
    window.removeEventListener("scroll", onScroll);
    document.removeEventListener("visibilitychange", onVisibility);
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
  };
}
