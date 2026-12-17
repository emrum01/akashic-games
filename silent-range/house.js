import { rooms, wallBeats } from "./rules.js";

const roomArt = [
  '<path fill="#604948" d="M4 48h42v25H4z"/><path fill="#efd5b2" d="M5 47q5-8 17-5l12 6z"/><path fill="#936f63" d="M25 46h22v19H25z"/><path d="m31 47 0 19m7-19v19" stroke="#caa780"/><path fill="#443139" d="M73 14v45h3V14z"/><path fill="#ffe2a1" d="M65 18h18l-3-10H69z"/>',
  '<path fill="#573b3b" d="M8 54h68v5H8zM12 59h4v14h-4zM69 59h4v14h-4z"/><path fill="#b97855" d="M13 21h20v33H13z"/><path fill="#564c47" d="M17 25h3v25h-3zM22 31h3v19h-3zM26 27h4v23h-4z"/><path fill="#342a39" d="M43 39h27v15H43z"/><path fill="#d1a975" d="M46 42h21v9H46z"/><path d="M54 46h10" stroke="#874d3d"/>',
  '<path d="M8 17q25 10 67 3" stroke="#6f4e4b" fill="none"/><path fill="#c78069" d="M17 20h13l1 21H16z"/><path fill="#7e7578" d="M37 23h18l-1 24H40z"/><path fill="#c9a180" d="M64 23h12v17H63z"/><path fill="#8c6655" d="M13 53h15v17H13z"/><path d="M17 57h8m-8 5h8" stroke="#c69b72"/><path fill="#595351" d="M56 63q1-13 13-7 7-6 10 1 6 3 4 9H53q-3-5 3-3z"/><path d="M57 64q-10 0-9-8" stroke="#595351" stroke-width="3" fill="none"/>',
  '<path fill="#695855" d="M6 49h33v19H6z"/><path fill="#a09580" d="M10 46q5-8 18-7h6v10H10z"/><path fill="#54413a" d="M9 19h21v16H9z"/><path fill="#b17b63" d="M11 21h17v12H11z"/><path fill="#927461" d="M38 57h35v3H38zm5 3h3v13h-3zm23 0h3v13h-3z"/><path fill="#e1b887" d="M48 51h9v6h-9z"/><path d="M57 53h3v3h-3" stroke="#e1b887" fill="none"/>',
  "",
  '<path fill="#765452" d="M8 38h77v4H8zm10 27h60v5H18z"/><path fill="#c48b62" d="M17 54h17v11H17z"/><path d="M28 54v-6h-6v6m12 1 5-3" stroke="#c48b62" stroke-width="2" fill="none"/><path fill="#595359" d="M57 54h14v11H57z"/><path fill="#b48359" d="M49 23h7v14h-7zm12 4h8v10h-8zm13-6h5v16h-5z"/>',
  '<path fill="#614546" d="M8 51h35v19H8z"/><path fill="#886c62" d="M15 52h4v15h-4zm10 0h2v15h-2zm7 0h3v15h-3z"/><path fill="#775545" d="M57 55h16l-2 13H60z"/><path fill="#717665" d="M64 55q-2-12-10-18 10-1 12 8 2-9 12-15-2 14-10 21z"/><path d="M66 38q2-11-4-16m11 25q6-3 8-7" stroke="#646f58" stroke-width="3" fill="none"/>',
  '<path fill="#786253" d="m9 49 38 1 0 18H9z"/><path fill="#b29477" d="M11 48h33v5H11z"/><path fill="#69483d" d="M51 56h35v5H51zm3 5h3v11h-3zm26 0h3v11h-3z"/><path fill="#d7b58b" d="M70 51h7v5h-7z"/><path fill="#5b4644" d="M20 24h10v22H20z"/><path fill="#ecc68c" d="M16 27h20l-3-9H20z"/>',
  '<path fill="#614747" d="M6 53h72v7H6zm4 7h4v12h-4zm59 0h4v12h-4z"/><path fill="#2f333b" d="M9 29h39v24H9z"/><path fill="#6d9e91" d="M13 33h31v16H13z"/><path fill="#cfaa70" d="M22 40q6-4 10 0l4-2v6l-4-2q-6 3-10-2z"/><path fill="#8c6251" d="M61 22h17v22H61z"/><path fill="#c6a172" d="M64 25h11v16H64z"/><path fill="#827066" d="m65 39 4-9 5 9z"/>',
];
const light = [
  "#ddb18b",
  "#c5ab8a",
  "#bfa799",
  "#ae998d",
  "",
  "#d3af89",
  "#d6af86",
  "#d1aa8c",
  "#aab499",
];

const frames = {
  "wall-ready": [-29.87, -23.2, 16.67, 71.92],
  "wall-hit": [-33.2, -21.6, 33.93, 70.18],
  "floor-ready": [-28.03, -48, 30.59, 48.77],
  "floor-hit": [-27.78, -40.83, 34.56, 41.73],
  "ceiling-ready": [-16.46, 6.34, 19.93, 76.86],
  "ceiling-hit": [-16.46, -0.3, 19.18, 83.35],
  "woman-ready": [-29.57, -20.93, 14.83, 67.16],
  "woman-hit": [-30.94, -19.66, 30.58, 65.79],
  "elder-ready": [-28.71, -21.15, 15.93, 67.41],
  "elder-hit": [-30.69, -19.8, 30.42, 66.06],
};

function kick(t) {
  if (t < 0 || t > 126) {
    return 0;
  }
  return Math.cos(t * 0.062) * (1 - t / 126) ** 2;
}
function move(x, y) {
  return "translate(" + x + " " + y + ")";
}
function resident(n) {
  const kind = ["elder", "floor", "woman", "woman", "", "wall", "woman", "ceiling", "elder"][n];
  return (
    '<g class="neighbor" data-room="' +
    n +
    '">' +
    ["ready", "hit"]
      .map((pose) => {
        const name = kind + "-" + pose,
          [x, y, w, h] = frames[name];
        return (
          '<image class="resident-' +
          pose +
          '" href="./assets/resident-' +
          name +
          '.webp" x="' +
          x +
          '" y="' +
          y +
          '" width="' +
          w +
          '" height="' +
          h +
          '" opacity="' +
          (pose === "ready" ? 1 : 0) +
          '"/>'
        );
      })
      .join("") +
    "</g>"
  );
}
function neighbor(n) {
  const col = n % 3,
    row = Math.floor(n / 3),
    side = col !== 1;
  const [x, y] = side ? [col === 0 ? 99 : 3, 41] : [row === 0 ? 64 : 53, row === 0 ? 88 : 3];
  const facing =
    col === 0 ? "" : col === 2 ? "scale(-1 1)" : row === 0 ? "rotate(90)" : "rotate(-90)";
  const beatMark = [1, 3, 5, 7].includes(n)
    ? '<text class="knock-word" text-anchor="middle" x="' +
      (n === 3 ? -18 : 16) +
      '" y="' +
      (n === 7 ? 19 : n === 1 ? -13 : -34) +
      '">ドン！</text>'
    : "";
  return (
    '<g transform="' +
    move(x, y) +
    '" style="--puzzle-hit:' +
    wallBeats(n)[0] +
    'ms">' +
    '<g transform="' +
    (side ? facing : "") +
    '">' +
    resident(n) +
    '</g><g transform="' +
    facing +
    '">' +
    '<path class="contact" d="M-3-6-7-16M-1-3 1-13M-3 10-10 18M1 7 3 14"/>' +
    '<path class="plaster" d="M2-10v25m3-19v13"/></g>' +
    beatMark +
    "</g>"
  );
}
export function performers(root, kitchen) {
  const nodes = [...root.querySelectorAll(".neighbor")].map((el) => {
    const n = Number(el.dataset.room);
    return {
      el,
      n,
      times: wallBeats(n),
      ready: el.querySelector(".resident-ready"),
      hit: el.querySelector(".resident-hit"),
      pose: -1,
    };
  });
  return function wallFrame(ms, reduced) {
    let x = 0,
      y = 0;
    for (const o of nodes) {
      const [one, two] = o.times;
      const hit = reduced || [one, two].some((t) => ms >= t - 12 && ms < t + 95) || ms >= two + 145;
      if (hit !== o.pose) {
        o.ready.setAttribute("opacity", hit ? "0" : "1");
        o.hit.setAttribute("opacity", hit ? "1" : "0");
        o.pose = hit;
      }
      if (reduced) {
        continue;
      }
      const t = kick(ms - one) + kick(ms - two),
        strength = [1, 3, 5, 7].includes(o.n) ? 2.3 : 0.45;
      const lean = hit ? 0.75 * Math.max(0, t) : 0;
      o.el.setAttribute("transform", "translate(" + lean.toFixed(2) + " 0)");
      x += (1 - (o.n % 3)) * strength * t;
      y += (1 - Math.floor(o.n / 3)) * strength * t;
    }
    kitchen.style.transform = "translate(" + x.toFixed(2) + "px," + y.toFixed(2) + "px)";
    return !reduced && ms < 1240;
  };
}

export function apartment(wallWord = "ドン！") {
  const roomsMarkup = rooms
    .map((n) => {
      const col = n % 3,
        row = Math.floor(n / 3);
      return (
        '<g class="room' +
        (n === 5 ? " near" : "") +
        '" transform="translate(' +
        (15 + 108 * col) +
        " " +
        (31 + 97 * row) +
        ')">' +
        '<rect class="room-light" x="0" y="0" width="102" height="91" fill="' +
        light[n] +
        '"/>' +
        '<g class="room-interior">' +
        '<path fill="#3c3540" opacity=".26" d="M0 2h102v5H0zm0 64h102v5H0z"/>' +
        '<path fill="#846959" d="M0 72h102v19H0z"/><path d="M0 75h102m0 7H0" stroke="#624d49"/>' +
        '<path fill="#574850" d="M89 10h10v62H89z"/><path fill="#ac9784" d="M92 42h3v3h-3z"/>' +
        roomArt[n] +
        "</g>" +
        neighbor(n) +
        '<rect x="0" y="0" width="102" height="91" fill="none" stroke="#141a2c" stroke-width="2" /></g>'
      );
    })
    .join("");
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 354 351" aria-hidden="true">' +
    '<path fill="#0b0f22" d="M0 335h354v16H0zM23 31h331v290l-23 18H23z"/>' +
    '<path fill="#404659" d="M11 27h332v298H11z"/>' +
    '<path fill="#687184" d="M4 23h346v8H4zM10 19h332v4H10zM49 11h26v8H49z"/>' +
    '<path fill="#687184" d="M11 127h332v2H11zm0 97h332v2H11zm0 97h332v2H11z"/>' +
    '<path d="M244 19V3m-14 6h28m-22 5h17" stroke="#687184" fill="none" stroke-width="2"/>' +
    roomsMarkup +
    '<rect x="123" y="128" width="102" height="91" fill="#151d32"/>' +
    '<path d="M11 325h332l11 12H0z" fill="#454b5b"/>' +
    '<path d="M23 332h308m-259-4-14 9m194-9 14 9" stroke="#73798a"/>' +
    '<path d="M4 337h346" stroke="#181f32" stroke-width="2"/>' +
    "</svg>";
  return svg.replaceAll("ドン！", wallWord);
}
