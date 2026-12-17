// One perspective camera per grid cell: a large open door never covers its neighbour.
// Front, cabinet, interior, feet, vents and hinged glass are real depth-tested surfaces.
// Enamel and the bun use different regions of the same original texture.
const patterns = [0x3f, 6, 0x5b, 0x4f, 0x66, 0x6d, 0x7d, 7, 0x7f, 0x6f];
const bars = [
  [0.16, 0, 0.68, 0.105],
  [0.81, 0.08, 0.19, 0.385],
  [0.81, 0.535, 0.19, 0.385],
  [0.16, 0.895, 0.68, 0.105],
  [0, 0.535, 0.19, 0.385],
  [0, 0.08, 0.19, 0.385],
  [0.16, 0.447, 0.68, 0.106],
];
const cream = [0.93, 0.79, 0.61],
  steel = [0.47, 0.35, 0.26],
  black = [0.135, 0.085, 0.076];
const gold = [1, 0.88, 0.26],
  lime = [0.55, 1, 0.62],
  red = [1, 0.26, 0.08];
const plain = [1, 1, 1];
const vertices =
  "attribute vec4 position;attribute vec4 atlas;attribute vec3 color;varying vec4 coords;varying vec3 tint;void main(){gl_Position=position;coords=atlas;tint=color;}";
const fragment =
  "precision mediump float;uniform sampler2D skin;varying vec4 coords;varying vec3 tint;void main(){if(coords.x<0.){gl_FragColor=vec4(tint,1.);return;} vec4 t=texture2D(skin,coords.xy);if(t.a<.5)discard;if(coords.z>=0.){vec2 q=max(abs((coords.zw-.5)*vec2(1.,.667))-vec2(.408,.241),0.);if(length(q)>.092)discard;}gl_FragColor=vec4(t.rgb*tint,1.);}";

export function makeKitchen(canvas, tex) {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: true,
    premultipliedAlpha: false,
    powerPreference: "low-power",
  });
  if (!gl) {
    return null;
  }
  const pipeline = gl.createProgram();
  for (const [type, code] of [
    [gl.VERTEX_SHADER, vertices],
    [gl.FRAGMENT_SHADER, fragment],
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      return null;
    }
    gl.attachShader(pipeline, shader);
  }
  gl.linkProgram(pipeline);
  if (!gl.getProgramParameter(pipeline, gl.LINK_STATUS)) {
    return null;
  }
  gl.useProgram(pipeline);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  for (const [name, count, where] of [
    ["position", 4, 0],
    ["atlas", 4, 4],
    ["color", 3, 8],
  ]) {
    const attr = gl.getAttribLocation(pipeline, name);
    gl.enableVertexAttribArray(attr);
    gl.vertexAttribPointer(attr, count, gl.FLOAT, false, 44, where * 4);
  }
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, tex);
  gl.enable(gl.DEPTH_TEST);
  gl.depthFunc(gl.LEQUAL);
  const stream = new Float32Array(16 * 95 * 6 * 11);
  let pos = 0;
  const is = [0, 1, 2, 0, 2, 3];
  let sx, sy, ox, oy, yc, ys, pc, ps, dc, ds;
  function quad(points, color, uv = null, face = false, swing = false) {
    for (const k of is) {
      const v = points[k];
      let x = v[0],
        z = v[2];
      if (swing) {
        const arm = x + 0.495,
          depth = z - 0.006;
        x = -0.495 + arm * dc - depth * ds;
        z = 0.006 + arm * ds + depth * dc;
      }
      const px = x * yc + z * ys,
        rz = z * yc - x * ys;
      const py = v[1] * pc + rz * ps,
        pz = rz * pc - v[1] * ps,
        w = 1 - pz * 0.215;
      stream[pos++] = ox * w + sx * px;
      stream[pos++] = oy * w - sy * py;
      stream[pos++] = -pz * 0.52;
      stream[pos++] = w;
      stream[pos++] = uv ? uv[k === 1 || k === 2 ? 2 : 0] : -1;
      stream[pos++] = uv ? uv[k >= 2 ? 3 : 1] : -1;
      stream[pos++] = face ? v[0] + 0.5 : -1;
      stream[pos++] = face ? v[1] * 1.5 + 0.5 : -1;
      stream[pos++] = color[0];
      stream[pos++] = color[1];
      stream[pos++] = color[2];
    }
  }
  function front(x, y, r, b, z, c, uv = null, face = false, swing = false) {
    quad(
      [
        [x, y, z],
        [r, y, z],
        [r, b, z],
        [x, b, z],
      ],
      c,
      uv,
      face,
      swing
    );
  }
  function side(x, y, r, b, near, far, c) {
    quad(
      [
        [x, y, near],
        [r, b, near],
        [r, b, far],
        [x, y, far],
      ],
      c
    );
  }
  function clock(seconds, small, fraction) {
    const text = small ? String(seconds) : "0:" + String(seconds).padStart(2, "0");
    const h = small ? 0.269 : 0.154,
      w = h * 0.54,
      gap = h * 0.079;
    const c = seconds === 0 ? red : seconds === 1 ? lime : gold;
    const y = small ? -0.164 : -0.161;
    let x = -0.12 - ((text.length - 1) * gap + w * (text.length - (small ? 0 : 0.76))) * 0.5;
    if (small && seconds === 1) {
      x -= w * 0.4;
    }
    if (small) {
      front(-0.348, -0.193, 0.106, 0.186, 0.014, [0.065, 0.042, 0.035]);
    }
    for (const ch of text) {
      if (ch === ":") {
        for (const dy of [0.23, 0.65]) {
          front(x, y + h * dy, x + w * 0.225, y + h * (dy + 0.11), 0.018, c);
        }
        x += w * 0.24 + gap;
        continue;
      }
      for (let k = 0; k < 7; k++) {
        if (!(patterns[Number(ch)] & (1 << k))) {
          continue;
        }
        const [a, b, r, d] = bars[k];
        front(x + a * w, y + b * h, x + (a + r) * w, y + (b + d) * h, 0.018, c);
      }
      x += w + gap;
    }
    if (fraction > 0) {
      const barY = small ? 0.134 : 0.049;
      front(-0.314, barY, 0.069, barY + 0.014, 0.019, [0.07, 0.13, 0.1]);
      front(-0.314, barY, -0.314 + 0.383 * fraction, barY + 0.014, 0.02, lime);
    }
  }
  function oven(layout, index, state, menu, t) {
    const { count, width, height, cw, ch, cols, left, top } = layout;
    const dense = count > 2;
    const yaw = menu ? -0.252 + 0.067 * Math.sin(t / 2200) : dense ? -0.113 : -0.205;
    const pitch = menu ? 0.17 + 0.03 * Math.sin(t / 3400) : dense ? 0.086 : 0.128;
    yc = Math.cos(yaw);
    ys = Math.sin(yaw);
    pc = Math.cos(pitch);
    ps = Math.sin(pitch);
    const a = 1.074 * state.open;
    dc = Math.cos(a);
    ds = Math.sin(a);
    const unit = Math.min(cw * (dense ? 0.867 : 0.851), ch * (dense ? 1.15 : 1.087));
    sx = (2 * unit) / width;
    sy = (2 * unit) / height;
    ox = (2 * (left + ((index % cols) + 0.5) * cw)) / width - 1 + sx * ys * 0.18;
    oy =
      1 - (2 * (top + (Math.floor(index / cols) + 0.5) * ch)) / height - sy * (ps * 0.11 - 0.005);
    // A softly chamfered 3D cabinet, not a background sprite.
    side(-0.43, -0.316, 0.429, -0.316, 0, -0.52, [0.97, 0.841, 0.655]);
    side(0.429, -0.316, 0.48, -0.29, 0, -0.52, [0.888, 0.75, 0.594]);
    side(0.48, -0.29, 0.492, -0.244, 0, -0.52, [0.832, 0.663, 0.49]);
    side(0.492, -0.244, 0.492, 0.244, 0, -0.52, [0.716, 0.554, 0.431]);
    side(0.492, 0.244, 0.47, 0.292, 0, -0.52, [0.611, 0.452, 0.343]);
    side(0.47, 0.292, 0.42, 0.326, 0, -0.52, [0.49, 0.37, 0.297]);
    side(0.42, 0.326, -0.436, 0.326, 0, -0.52, [0.37, 0.29, 0.251]);
    side(-0.436, 0.326, -0.488, 0.261, 0, -0.52, steel);
    side(-0.488, 0.261, -0.488, -0.255, 0, -0.52, steel);
    side(-0.488, -0.255, -0.43, -0.316, 0, -0.52, cream);
    if (count <= 4) {
      for (let k = 0; k < 7; k++) {
        side(
          0.493,
          -0.15 + k * 0.039,
          0.493,
          -0.134 + k * 0.039,
          -0.12,
          -0.416,
          [0.217, 0.155, 0.132]
        );
      }
    }
    for (const x of [-0.408, 0.319]) {
      front(x, 0.29, x + 0.096, 0.366, -0.034, black);
      side(x + 0.096, 0.296, x + 0.096, 0.366, -0.034, -0.162, [0.09, 0.06, 0.057]);
    }
    // Front controls, recessed enamel frame and a lit, deep interior.
    front(0.273, -1 / 3, 0.5, 1 / 3, 0, plain, [0.771, 0.021, 0.986, 0.975], true);
    if (a > 0) {
      front(-0.5, -1 / 3, 0.273, 1 / 3, 0, [0.99, 0.88, 0.73], [0.016, 0.021, 0.771, 0.975], true);
      front(-0.452, -0.272, 0.232, 0.269, 0.001, steel);
      front(-434 / 1000, -0.252, 0.215, 0.251, 0.002, black);
      front(
        -0.416,
        -0.237,
        0.197,
        0.236,
        0.003,
        [1.2 * state.lit, 1.29 * state.lit, 1.34 * state.lit],
        [0.135, 0.202, 0.632, 0.791]
      );
      // Light and depth along the left edge of the opening.
      front(-0.416, -0.237, -0.38, 0.235, 0.004, [0.497, 0.239, 0.088]);
      front(-0.38, -0.237, -0.373, 0.235, 0.004, [0.89, 0.628, 0.2]);
      front(-0.414, -0.239, 0.193, -0.224, 0.004, [0.41, 0.228, 0.103]);
      // Door glass darkens as the cavity is uncovered.
      front(
        -0.5,
        -1 / 3,
        0.273,
        1 / 3,
        0.006,
        [1 - 0.37 * state.open, 1 - 0.31 * state.open, 1 - 0.18 * state.open],
        [0.016, 0.021, 0.771, 0.975],
        true,
        true
      );
      front(-0.4, -0.246, 0.166, 0.244, 0.008, [0.075, 0.072, 0.099], null, false, true);
      quad(
        [
          [0.265, -0.314, -0.014],
          [0.265, 0.314, -0.014],
          [0.265, 0.314, 0.009],
          [0.265, -0.314, 0.009],
        ],
        steel,
        null,
        false,
        true
      );
    } else {
      front(-0.5, -1 / 3, 0.273, 1 / 3, 0.006, plain, [0.016, 0.021, 0.771, 0.975], true, true);
      clock(state.time, dense, state.fraction);
    }
  }
  return function draw(layout, states, menu, time) {
    const ratio = Math.min(window.devicePixelRatio || 1, 2.5);
    const w = Math.round(layout.width * ratio),
      h = Math.round(layout.height * ratio);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    pos = 0;
    for (let i = 0; i < states.length; i++) {
      oven(layout, i, states[i], menu, time);
    }
    gl.bufferData(gl.ARRAY_BUFFER, stream.subarray(0, pos), gl.DYNAMIC_DRAW);
    gl.drawArrays(gl.TRIANGLES, 0, pos / 11);
  };
}
