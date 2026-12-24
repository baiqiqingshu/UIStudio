import { ref as Mt, shallowRef as At, watch as xt, defineComponent as Lt, computed as wt, openBlock as it, createElementBlock as st, normalizeStyle as St, unref as at, toDisplayString as Ft } from "vue";
const nt = { nodes: 500, depth: 12, labelLength: 120, headLabelLength: 500 };
function Pt(n) {
  let s = 0;
  const r = /* @__PURE__ */ new WeakSet(), o = (t, e, l) => {
    if (!t || typeof t != "object" || Array.isArray(t))
      throw new Error(`${l} 必须是节点对象`);
    if (r.has(t)) throw new Error(`${l} 包含循环或重复节点引用`);
    if (r.add(t), ++s > nt.nodes) throw new Error(`最多支持 ${nt.nodes} 个节点`);
    if (e > nt.depth) throw new Error(`最多支持 ${nt.depth} 层树结构`);
    const i = t;
    if (typeof i.label != "string" || !i.label.trim())
      throw new Error(`${l}.label 必须是非空字符串`);
    const c = e === 1 ? nt.headLabelLength : nt.labelLength;
    if (Array.from(i.label).length > c) throw new Error(`${l}.label 最多 ${c} 个字符`);
    if (i.id !== void 0 && typeof i.id != "string")
      throw new Error(`${l}.id 必须是字符串`);
    if (i.children !== void 0) {
      if (!Array.isArray(i.children)) throw new Error(`${l}.children 必须是数组`);
      i.children.forEach((a, d) => o(a, e + 1, `${l}.children[${d}]`));
    }
  };
  o(n, 1, "data");
}
function Rt(n) {
  return 1 + (n.children ?? []).reduce((s, r) => s + Rt(r), 0);
}
const jt = { min: 240, max: 960 }, Ct = {
  headStyle: [
    "fish",
    "slim",
    "shark",
    "roundfish",
    "carp",
    "sunfish",
    "triangle",
    "rounded",
    "label"
  ],
  tailStyle: ["fork", "fan", "crescent", "chevron"],
  spineStyle: ["tapered", "vertebrae", "double", "line"],
  boneStyle: ["curved", "tapered", "jointed", "straight"],
  categoryStyle: ["fin", "pill", "ribbon", "outline"],
  causeStyle: ["dot", "card", "underline"]
}, Qt = {
  fish: [300, 160, 144, 0.465, 0.57, 0.3],
  slim: [300, 108, 158, 0.445, 0.5, 0.4],
  shark: [300, 184, 132, 0.4, 0.6, 0.36],
  roundfish: [340, 240, 158, 0.36, 0.5, 0.52],
  carp: [340, 230, 158, 0.43, 0.54, 0.4],
  sunfish: [340, 260, 132, 0.4, 0.6, 0.36],
  triangle: [340, 240, 144, 0.36, 0.5, 0.4],
  rounded: [300, 108, 246, 0.5, 0.5, 0.74],
  label: [300, 108, 258, 0.5, 0.5, 0.8]
};
function Nt(n, s, r = 0) {
  const [o, t, e, l, i, c] = Qt[n], a = Math.sqrt(Math.max(1, r / (2 * e))), d = s ?? Math.min(jt.max, Math.ceil(o * a));
  return {
    width: d,
    minHeight: t,
    textWidth: e * d / o,
    textCenter: l,
    textY: i,
    textHeightRatio: c
  };
}
function zt(n, s, r, o, t, e) {
  const l = e === "curved" ? 60 * t * (1 - t) : e === "jointed" ? 18 * (1 - Math.abs(2 * t - 1)) : 0;
  return { x: n + (r - n) * t + l, y: s + (o - s) * t };
}
function J(n) {
  return { ...n, backgroundPattern: "plain", patternColor: n.spineColor };
}
const pt = {
  ocean: J({
    headStyle: "fish",
    tailStyle: "fork",
    spineStyle: "tapered",
    boneStyle: "curved",
    categoryStyle: "fin",
    causeStyle: "dot",
    background: "#ffffff",
    spineColor: "#334155",
    branchColors: ["#176f67"],
    textColor: "#334155",
    mutedColor: "#475569",
    headBackground: "#edf6f5",
    headTextColor: "#246f65",
    fontFamily: 'Inter, "Microsoft YaHei", "PingFang SC", sans-serif',
    fontSize: 14,
    lineWidth: 2,
    nodeRadius: 10
  }),
  classic: J({
    headStyle: "rounded",
    tailStyle: "chevron",
    spineStyle: "line",
    boneStyle: "straight",
    categoryStyle: "outline",
    causeStyle: "underline",
    background: "#ffffff",
    spineColor: "#27272a",
    branchColors: ["#3f3f46"],
    textColor: "#27272a",
    mutedColor: "#52525b",
    headBackground: "#f4f4f5",
    headTextColor: "#27272a",
    fontFamily: '"Microsoft YaHei", sans-serif',
    fontSize: 14,
    lineWidth: 2,
    nodeRadius: 3
  }),
  forest: J({
    headStyle: "fish",
    tailStyle: "fan",
    spineStyle: "double",
    boneStyle: "curved",
    categoryStyle: "pill",
    causeStyle: "dot",
    background: "#f8fcf7",
    spineColor: "#365b3c",
    branchColors: ["#356642"],
    textColor: "#34533b",
    mutedColor: "#47604a",
    headBackground: "#eaf2e6",
    headTextColor: "#49683d",
    fontFamily: '"Microsoft YaHei", sans-serif',
    fontSize: 14,
    lineWidth: 2.5,
    nodeRadius: 12
  }),
  sunset: J({
    headStyle: "fish",
    tailStyle: "crescent",
    spineStyle: "tapered",
    boneStyle: "tapered",
    categoryStyle: "ribbon",
    causeStyle: "card",
    background: "#fffbf7",
    spineColor: "#854b43",
    branchColors: ["#924635"],
    textColor: "#704f4a",
    mutedColor: "#76564e",
    headBackground: "#fbe9df",
    headTextColor: "#99634e",
    fontFamily: '"Microsoft YaHei", sans-serif',
    fontSize: 14,
    lineWidth: 2,
    nodeRadius: 18
  }),
  midnight: J({
    headStyle: "shark",
    tailStyle: "fork",
    spineStyle: "vertebrae",
    boneStyle: "jointed",
    categoryStyle: "fin",
    causeStyle: "card",
    background: "#18212e",
    spineColor: "#cbd5e1",
    branchColors: ["#9ddadc"],
    textColor: "#e2e8f0",
    mutedColor: "#cbd5e1",
    headBackground: "#26384a",
    headTextColor: "#b4d8d3",
    fontFamily: '"Microsoft YaHei", sans-serif',
    fontSize: 14,
    lineWidth: 2,
    nodeRadius: 10
  }),
  industrial: J({
    headStyle: "label",
    tailStyle: "chevron",
    spineStyle: "double",
    boneStyle: "straight",
    categoryStyle: "outline",
    causeStyle: "dot",
    background: "#f7faff",
    spineColor: "#163f71",
    branchColors: ["#194f89"],
    textColor: "#173653",
    mutedColor: "#28496b",
    headBackground: "#e6f0fd",
    headTextColor: "#163f71",
    fontFamily: '"Microsoft YaHei", sans-serif',
    fontSize: 17,
    lineWidth: 2,
    nodeRadius: 0
  }),
  print: J({
    headStyle: "label",
    tailStyle: "chevron",
    spineStyle: "line",
    boneStyle: "straight",
    categoryStyle: "outline",
    causeStyle: "underline",
    background: "#ffffff",
    spineColor: "#000000",
    branchColors: ["#000000"],
    textColor: "#000000",
    mutedColor: "#000000",
    headBackground: "#ffffff",
    headTextColor: "#000000",
    fontFamily: '"Microsoft YaHei", sans-serif',
    fontSize: 16,
    lineWidth: 1.6,
    nodeRadius: 2
  }),
  ink: J({
    headStyle: "fish",
    tailStyle: "fan",
    spineStyle: "tapered",
    boneStyle: "tapered",
    categoryStyle: "fin",
    causeStyle: "dot",
    background: "#ffffff",
    spineColor: "#000000",
    branchColors: ["#000000"],
    textColor: "#000000",
    mutedColor: "#000000",
    headBackground: "#ffffff",
    headTextColor: "#000000",
    fontFamily: '"Microsoft YaHei", sans-serif',
    fontSize: 17,
    lineWidth: 2.1,
    nodeRadius: 2
  }),
  report: J({
    headStyle: "rounded",
    tailStyle: "chevron",
    spineStyle: "line",
    boneStyle: "straight",
    categoryStyle: "pill",
    causeStyle: "card",
    background: "#ffffff",
    spineColor: "#124f52",
    branchColors: ["#12605e"],
    textColor: "#193d40",
    mutedColor: "#36585a",
    headBackground: "#e9f5f3",
    headTextColor: "#124f52",
    fontFamily: '"Microsoft YaHei", sans-serif',
    fontSize: 16,
    lineWidth: 2,
    nodeRadius: 12
  })
};
function vt(n) {
  return typeof n == "string" && n.trim() !== "" && !/url\s*\(/i.test(n);
}
function Bt(n = "ocean", s = {}) {
  if (typeof n != "string" || !Object.prototype.hasOwnProperty.call(pt, n))
    throw new Error(`未知样式：${String(n)}`);
  if (!s || typeof s != "object" || Array.isArray(s))
    throw new Error("theme 必须为对象");
  const r = pt[n], o = Object.fromEntries(
    Object.entries(s).filter(([, c]) => c !== void 0)
  ), t = { ...r, ...o };
  if (o.patternColor === void 0 && (t.patternColor = t.spineColor), !Array.isArray(t.branchColors) || !t.branchColors.length)
    throw new Error("branchColors 至少需要一种颜色");
  if (t.branchColors = [...t.branchColors], !t.branchColors.every(vt)) throw new Error("branchColors 包含无效颜色");
  for (const c of Object.keys(
    Ct
  ))
    if (!Ct[c].includes(t[c]))
      throw new Error(`${c} 不支持样式：${String(t[c])}`);
  if (!["plain", "grid", "dots"].includes(t.backgroundPattern))
    throw new Error("backgroundPattern 必须为 plain / grid / dots");
  for (const c of [
    "background",
    "spineColor",
    "patternColor",
    "textColor",
    "mutedColor",
    "headBackground",
    "headTextColor"
  ])
    if (!vt(t[c])) throw new Error(`${c} 必须是非空的本地颜色字符串`);
  if (typeof t.fontFamily != "string" || !t.fontFamily.trim())
    throw new Error("fontFamily 必须是非空字符串");
  const { headWidth: e } = t, { min: l, max: i } = jt;
  if (e !== void 0 && (!Number.isFinite(e) || e < l || e > i))
    throw new Error(`headWidth 必须是 ${l}–${i} 之间的有限数值`);
  for (const c of ["fontSize", "lineWidth", "nodeRadius"])
    if (!Number.isFinite(t[c]) || t[c] < (c === "nodeRadius" ? 0 : 0.1))
      throw new Error(`${c} 必须是有效正数`);
  if (t.fontSize > 40 || t.lineWidth > 12 || t.nodeRadius > 40)
    throw new Error("字体最大为 40，线宽最大为 12，圆角最大为 40");
  return t;
}
function et(n, s) {
  return Array.from(n).reduce((r, o) => {
    const t = /[MW@%]/.test(o) ? 1 : /[A-Z]/.test(o) ? 0.78 : /[\u0000-\u00ff]/.test(o) ? 0.65 : 1.05;
    return r + t * s;
  }, 0);
}
function D(n, s, r) {
  const o = [];
  let t = "";
  for (const e of n)
    e === `
` || t && et(t + e, r) > s ? (o.push(t), t = e === `
` ? "" : e) : t += e;
  return o.push(t), o;
}
function _t(n, s = "ocean", r = {}) {
  Pt(n);
  const o = Bt(s, r), { fontSize: t } = o, e = t * 1.4, l = (n.children ?? []).map((y, M) => {
    const v = [];
    let I = 0, j = 0;
    const N = (E, B, W) => {
      const z = D(E.label, 210, t), O = v.length;
      v.push({ node: E, depth: B, parent: W, text: z, offset: I }), I += z.length * e + 20, j = Math.max(j, B), E.children?.forEach((U) => N(U, B + 1, O));
    };
    return y.children?.forEach((E) => N(E, 0, -1)), { node: y, index: M, rows: v, span: Math.max(145, I + 60), width: 400 + j * 20 };
  }), i = Math.max(145, ...l.filter((y) => y.index % 2 === 0).map((y) => y.span)), c = Math.max(
    145,
    ...l.filter((y) => y.index % 2 === 1).map((y) => y.span)
  ), a = t + 1, d = Math.max(
    78,
    ...l.map((y) => D(y.node.label, 230, a).length * a * 1.4 + 48)
  ), f = t + 3, $ = Math.max(
    ...n.label.split(`
`).map((y) => et(y, f))
  ), u = Nt(o.headStyle, o.headWidth, $), C = D(n.label, u.textWidth, f), x = Math.max(
    u.minHeight,
    (C.length * f * 1.4 + 12) / u.textHeightRatio
  ), w = Math.max(d + i, x / 2 + 20), R = Math.max(w + c + d, w + x / 2 + 20), Y = [];
  for (let y = 0; y < Math.ceil(l.length / 2); y++)
    Y.push(Math.max(l[y * 2]?.width ?? 0, l[y * 2 + 1]?.width ?? 0));
  const Z = Math.max(850, Y.reduce((y, M) => y + M, 0) + u.width + 130), X = Z - u.width - 16, A = o.lineWidth * 0.65, p = [], k = [], Q = [], g = (y, M, v, I, j, N, E = "connector") => p.push({ x1: y, y1: M, x2: v, y2: I, color: j, width: N, opacity: 1, kind: E });
  g(
    74,
    w,
    X + u.width * 0.22,
    w,
    o.spineColor,
    o.lineWidth + 1,
    "spine"
  );
  for (const y of l) {
    const M = Math.floor(y.index / 2), v = 100 + Y.slice(0, M).reduce((b, _) => b + _, 0), I = Y[M], j = y.index % 2 === 0 ? -1 : 1, N = j === -1 ? i : c, E = v + I - 18, B = E - 135, W = w + j * N, z = o.branchColors[y.index % o.branchColors.length];
    g(E, w, B, W, z, o.lineWidth, "bone");
    const O = D(y.node.label, 230, a), U = O.length * a * 1.4 + 32, V = j === -1 ? W - U - 8 : W + 8, q = Math.max(110, Math.min(294, et(y.node.label, a) + 64));
    Q.push({
      kind: "category",
      direction: j,
      x: B - q / 2,
      y: V,
      width: q,
      height: U,
      fill: o.background,
      stroke: z,
      radius: o.nodeRadius
    }), k.push({
      x: B,
      y: V + a + 16 + (o.categoryStyle === "fin" ? j * 6 : 0),
      lines: O,
      color: z,
      size: a,
      weight: 600,
      anchor: "middle"
    });
    const ot = j === -1 ? W + 26 : w + 30, K = y.rows.map((b) => ({
      x: v + b.depth * 20,
      y: ot + b.offset
    }));
    y.rows.forEach((b, _) => {
      const L = K[_], G = L.y + b.text.length * e + 3;
      if (k.push({
        x: L.x + 5,
        y: L.y + t,
        lines: b.text,
        color: b.depth === 0 ? o.textColor : o.mutedColor,
        size: t,
        weight: 500,
        anchor: "start"
      }), b.parent === -1) {
        const F = zt(
          E,
          w,
          B,
          W,
          Math.abs(G - w) / N,
          o.boneStyle
        ), h = Math.max(...b.text.map((S) => et(S, t)));
        o.causeStyle === "card" && Q.push({
          kind: "cause",
          x: L.x - 2,
          y: L.y - 6,
          width: h + 18,
          height: b.text.length * e + 12,
          fill: o.background,
          stroke: z,
          radius: Math.min(o.nodeRadius, 8)
        }), g(
          o.causeStyle === "card" ? L.x + h + 16 : L.x,
          G,
          F.x,
          G,
          z,
          A,
          "cause"
        );
      } else {
        const F = K[b.parent], h = y.rows[b.parent], S = F.y + h.text.length * e + 3, H = L.x - 10;
        g(H, S, H, G, z, A), g(
          H,
          G,
          L.x + Math.max(...b.text.map((P) => et(P, t))) + 8,
          G,
          z,
          A
        );
      }
    });
  }
  return Q.push({
    kind: "head",
    x: X,
    y: w - x / 2,
    width: u.width,
    height: x,
    fill: o.headBackground,
    stroke: o.spineColor,
    radius: o.headStyle === "label" ? o.nodeRadius : o.nodeRadius + 4
  }), k.push({
    x: X + u.width * u.textCenter,
    y: w + x * (u.textY - 0.5) - (C.length - 1) * f * 0.7 + f * 0.3,
    lines: C,
    color: o.headTextColor,
    size: f,
    weight: 600,
    anchor: "middle"
  }), { width: Z, height: R, lines: p, labels: k, boxes: Q, theme: o };
}
function m(n) {
  return n.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").replace(
    /[&<>"']/g,
    (s) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[s]
  );
}
const T = (n, s = "") => `<path d="${n}" ${s}/>`, yt = (n, s, r, o = "") => `<circle cx="${n}" cy="${s}" r="${r}" ${o}/>`, dt = (n, s = n.radius) => `<rect x="${n.x}" y="${n.y}" width="${n.width}" height="${n.height}" rx="${s}"/>`;
function Gt(n, s) {
  const { x: r, y: o, width: t, height: e } = n, l = s.theme, i = (u, C) => `${r + t * u} ${o + e * C}`, c = l.headStyle, a = !["rounded", "label"].includes(c), d = `data-part="head" data-style="${c}" fill="${m(n.fill)}" stroke="${m(a ? l.headTextColor : n.stroke)}" stroke-opacity="${a ? 0.4 : 1}" stroke-width="${a ? Math.max(1, l.lineWidth * 0.65) : l.lineWidth}" stroke-linejoin="round"`;
  let f = "", $ = "";
  if (c === "fish" ? $ = `M${i(0.11, 0.12)} C${i(0.23, 0.035)} ${i(0.65, 0.12)} ${i(0.9, 0.36)} Q${i(0.975, 0.44)} ${i(0.985, 0.52)} C${i(0.76, 0.72)} ${i(0.38, 0.955)} ${i(0.13, 0.92)} Q${i(0.045, 0.91)} ${i(0.065, 0.8)} C${i(0.13, 0.61)} ${i(0.13, 0.4)} ${i(0.065, 0.23)} Q${i(0.045, 0.16)} ${i(0.11, 0.12)} Z` : c === "slim" ? $ = `M${i(0.075, 0.5)} C${i(0.075, 0.25)} ${i(0.29, 0.12)} ${i(0.56, 0.13)} C${i(0.8, 0.14)} ${i(0.965, 0.32)} ${i(0.98, 0.5)} C${i(0.965, 0.68)} ${i(0.8, 0.86)} ${i(0.56, 0.87)} C${i(0.29, 0.88)} ${i(0.075, 0.75)} ${i(0.075, 0.5)} Z` : c === "shark" ? $ = `M${i(0.085, 0.085)} C${i(0.31, 0.025)} ${i(0.76, 0.12)} ${i(0.98, 0.43)} L${i(0.74, 0.5)} Q${i(0.83, 0.58)} ${i(0.935, 0.61)} C${i(0.745, 0.845)} ${i(0.43, 0.96)} ${i(0.095, 0.935)} Q${i(0.17, 0.5)} ${i(0.085, 0.085)} Z` : c === "roundfish" ? $ = `M${i(0.13, 0.045)} C${i(0.37, 0.065)} ${i(0.745, 0.21)} ${i(0.955, 0.42)} Q${i(1, 0.5)} ${i(0.955, 0.58)} C${i(0.745, 0.79)} ${i(0.37, 0.935)} ${i(0.13, 0.955)} Q${i(0.055, 0.96)} ${i(0.055, 0.865)} L${i(0.055, 0.135)} Q${i(0.055, 0.04)} ${i(0.13, 0.045)} Z` : c === "carp" ? $ = `M${i(0.075, 0.5)} C${i(0.075, 0.225)} ${i(0.225, 0.055)} ${i(0.44, 0.055)} C${i(0.67, 0.055)} ${i(0.88, 0.29)} ${i(0.975, 0.455)} Q${i(1, 0.5)} ${i(0.975, 0.545)} C${i(0.88, 0.71)} ${i(0.67, 0.945)} ${i(0.44, 0.945)} C${i(0.225, 0.945)} ${i(0.075, 0.775)} ${i(0.075, 0.5)} Z` : c === "sunfish" ? $ = `M${i(0.1, 0.055)} C${i(0.43, 0.015)} ${i(0.76, 0.16)} ${i(0.98, 0.395)} L${i(0.65, 0.505)} Q${i(0.76, 0.6)} ${i(0.915, 0.65)} C${i(0.73, 0.865)} ${i(0.45, 0.98)} ${i(0.105, 0.945)} Q${i(0.2, 0.5)} ${i(0.1, 0.055)} Z` : c === "triangle" ? $ = `M${i(0.12, 0.06)} L${i(0.965, 0.465)} Q${i(1, 0.5)} ${i(0.965, 0.535)} L${i(0.12, 0.94)} Q${i(0.075, 0.965)} ${i(0.075, 0.91)} L${i(0.075, 0.09)} Q${i(0.075, 0.035)} ${i(0.12, 0.06)} Z` : c === "rounded" ? f = dt(n, Math.min(e / 2, 38)) : f = dt(n), a) {
    let u = "";
    const C = c === "shark" || c === "sunfish";
    if (c === "fish" || c === "slim" || C || c === "carp") {
      const x = r + t * (C ? 0.4 : c === "slim" ? 0.84 : 0.67), w = o + e * (c === "slim" ? 0.32 : 0.25);
      u += yt(
        x,
        w,
        c === "slim" ? 3.2 : 4,
        `data-feature="eye" fill="${m(l.headTextColor)}" stroke="none" opacity=".75"`
      );
    }
    ["triangle", "roundfish"].includes(c) || (u += T(
      `M${i(0.15, 0.3)} C${i(0.12, 0.41)} ${i(0.12, 0.59)} ${i(0.15, 0.7)}`,
      `data-feature="gill" fill="none" stroke="${m(l.headTextColor)}" stroke-width="1.2" stroke-opacity=".27" stroke-linecap="round"`
    )), c === "slim" && (u += T(
      `M${i(0.915, 0.58)} Q${i(0.946, 0.59)} ${i(0.97, 0.55)}`,
      `data-feature="mouth" fill="none" stroke="${m(l.headTextColor)}" stroke-width="1" stroke-opacity=".5" stroke-linecap="round"`
    )), f = T($, `data-feature="silhouette"${C ? ' data-mouth="notch"' : ""}`) + u;
  }
  return `<g ${d}>${f}</g>`;
}
function Yt(n, s) {
  const { theme: r } = s, o = n.x1, t = n.y1;
  let e = "";
  if (r.tailStyle === "fork")
    e = T(
      `M${o} ${t - 7} C${o - 18} ${t - 17} ${o - 40} ${t - 34} 15 ${t - 34} Q23 ${t - 13} 35 ${t} Q23 ${t + 13} 15 ${t + 34} C${o - 40} ${t + 34} ${o - 18} ${t + 17} ${o} ${t + 7} Z`
    ), e += T(
      `M${o - 4} ${t - 3} L26 ${t - 26} M${o - 4} ${t + 3} L26 ${t + 26}`,
      'fill="none" opacity=".35"'
    );
  else if (r.tailStyle === "fan") {
    e = T(
      `M${o} ${t - 6} Q45 ${t - 20} 23 ${t - 35} Q5 ${t} 23 ${t + 35} Q45 ${t + 20} ${o} ${t + 6} Z`
    );
    for (const l of [-23, -11, 0, 11, 23])
      e += T(`M${o - 3} ${t} L21 ${t + l}`, 'fill="none" opacity=".3"');
  } else r.tailStyle === "crescent" ? (e = T(
    `M${o} ${t - 6} Q40 ${t - 10} 15 ${t - 38} Q32 ${t} 15 ${t + 38} Q40 ${t + 10} ${o} ${t + 6} Z`
  ), e += T(`M${o - 6} ${t} H37`, 'fill="none" opacity=".3"')) : e = T(`M28 ${t - 18} L${o} ${t} L28 ${t + 18}`, 'fill="none"');
  return `<g data-part="tail" data-style="${r.tailStyle}" fill="${m(r.headBackground)}" stroke="${m(r.spineColor)}" stroke-width="${r.lineWidth}" stroke-linecap="round" stroke-linejoin="round">${e}</g>`;
}
function Ot(n, s) {
  const { x1: r, x2: o, y1: t } = n, { theme: e } = s, l = o - r, i = Math.max(4, e.lineWidth * 2.2);
  let c = "";
  if (e.spineStyle === "tapered")
    c = T(
      `M${r} ${t} C${r + l * 0.25} ${t - i} ${o - l * 0.2} ${t - i} ${o} ${t - 2} L${o} ${t + 2} C${o - l * 0.2} ${t + i} ${r + l * 0.25} ${t + i} ${r} ${t} Z`,
      `fill="${m(e.spineColor)}" stroke="none" opacity=".85"`
    ), c += T(
      `M${r + 20} ${t} H${o}`,
      `fill="none" stroke-width="${Math.max(0.6, e.lineWidth * 0.4)}"`
    );
  else if (e.spineStyle === "vertebrae") {
    c = T(`M${r} ${t} H${o}`, `stroke-width="${e.lineWidth}"`);
    const a = Math.min(80, Math.floor(l / 27)), d = l / Math.max(1, a);
    for (let f = 1; f < a; f++) {
      const $ = r + d * f, u = Math.min(6, d * 0.22);
      c += T(
        `M${$ - u} ${t - i} Q${$} ${t - i - 2} ${$ + u} ${t - i} Q${$ + u - 2} ${t} ${$ + u} ${t + i} Q${$} ${t + i + 2} ${$ - u} ${t + i} Q${$ - u + 2} ${t} ${$ - u} ${t - i} Z`,
        `fill="${m(e.headBackground)}" stroke-width="${e.lineWidth * 0.65}"`
      );
    }
  } else e.spineStyle === "double" ? c = T(
    `M${r} ${t} Q${r} ${t - i} ${r + 10} ${t - i} H${o} M${r} ${t} Q${r} ${t + i} ${r + 10} ${t + i} H${o}`,
    `fill="none" stroke-width="${e.lineWidth * 0.8}"`
  ) : c = `<line x1="${r}" y1="${t}" x2="${o}" y2="${t}" stroke-width="${n.width}"/>`;
  return `<g data-part="spine" data-style="${e.spineStyle}" stroke="${m(e.spineColor)}" stroke-linecap="round" fill="none">${c}</g>`;
}
function Dt(n, s) {
  const { x1: r, y1: o, x2: t, y2: e, width: l } = n, { theme: i } = s, c = zt(r, o, t, e, 0.5, i.boneStyle);
  let a = "";
  if (i.boneStyle === "curved")
    a = T(
      `M${r} ${o} Q${(r + t) / 2 + 30} ${(o + e) / 2} ${t} ${e}`,
      `fill="none" stroke-width="${l}"`
    );
  else if (i.boneStyle === "tapered") {
    const d = Math.hypot(t - r, e - o), f = Math.max(2.5, l * 1.5), $ = -(e - o) / d * f, u = (t - r) / d * f;
    a = T(
      `M${r + $} ${o + u} Q${(r + t) / 2 + $ * 0.45} ${(o + e) / 2 + u * 0.45} ${t} ${e} Q${(r + t) / 2 - $ * 0.45} ${(o + e) / 2 - u * 0.45} ${r - $} ${o - u} Z`,
      `fill="${m(n.color)}" stroke="none" opacity=".8"`
    );
  } else i.boneStyle === "jointed" ? (a = T(
    `M${r} ${o} L${c.x} ${c.y} L${t} ${e}`,
    `fill="none" stroke-width="${l}"`
  ), a += yt(
    c.x,
    c.y,
    Math.max(3, l * 1.6),
    `fill="${m(i.background)}" stroke-width="${l * 0.8}"`
  )) : a = `<line x1="${r}" y1="${o}" x2="${t}" y2="${e}" stroke-width="${l}"/>`;
  return i.boneStyle !== "straight" && (a += yt(
    r,
    o,
    Math.max(3, l * 1.7),
    `fill="${m(i.background)}" stroke-width="${l * 0.8}"`
  )), `<g data-part="bone" data-style="${i.boneStyle}" stroke="${m(n.color)}" stroke-linecap="round" stroke-linejoin="round">${a}</g>`;
}
function Zt(n, s) {
  const { x: r, y: o, width: t, height: e } = n, { theme: l } = s;
  let i = "", c = n.fill;
  if (l.categoryStyle === "fin") {
    const d = r + t * 0.5;
    i = n.direction === -1 ? T(
      `M${r + 18} ${o} H${r + t - 18} Q${r + t} ${o} ${r + t} ${o + 14} V${o + e - 24} Q${r + t} ${o + e - 12} ${r + t - 14} ${o + e - 12} H${d + 18} L${d} ${o + e} L${d - 18} ${o + e - 12} H${r + 14} Q${r} ${o + e - 12} ${r} ${o + e - 24} V${o + 14} Q${r} ${o} ${r + 18} ${o} Z`
    ) : T(
      `M${d} ${o} L${d + 18} ${o + 12} H${r + t - 14} Q${r + t} ${o + 12} ${r + t} ${o + 24} V${o + e - 14} Q${r + t} ${o + e} ${r + t - 18} ${o + e} H${r + 18} Q${r} ${o + e} ${r} ${o + e - 14} V${o + 24} Q${r} ${o + 12} ${r + 14} ${o + 12} H${d - 18} Z`
    );
  } else l.categoryStyle === "pill" ? i = dt(n, Math.min(e / 2, 28)) : l.categoryStyle === "ribbon" ? i = T(
    `M${r} ${o} H${r + t} L${r + t - 12} ${o + e / 2} L${r + t} ${o + e} H${r} L${r + 12} ${o + e / 2} Z`
  ) : i = dt(n);
  const a = l.categoryStyle === "outline" ? "" : `<g fill="${m(n.stroke)}" fill-opacity=".1" stroke="none">${i}</g>`;
  return `<g data-part="category" data-style="${l.categoryStyle}" fill="${m(c)}" stroke="${m(n.stroke)}" stroke-width="${l.lineWidth * 0.75}" stroke-linejoin="round">${i}${a}</g>`;
}
function Xt(n) {
  const s = n.lines.find((e) => e.kind === "spine"), r = n.lines.filter((e) => e.kind === "bone").map((e) => Dt(e, n)).join(""), o = n.lines.filter((e) => e.kind === "cause" || e.kind === "connector").map((e) => {
    const l = `<line x1="${e.x1}" y1="${e.y1}" x2="${e.x2}" y2="${e.y2}" stroke="${m(e.color)}" stroke-width="${e.width}" opacity="${e.opacity}" stroke-linecap="round"/>`, i = e.kind === "cause" && n.theme.causeStyle === "dot" ? yt(e.x1, e.y1, 2.4, `fill="${m(e.color)}"`) : "";
    return `<g data-part="${e.kind}"${e.kind === "cause" ? ` data-style="${n.theme.causeStyle}"` : ""}>${l}${i}</g>`;
  }).join(""), t = n.boxes.map(
    (e) => e.kind === "head" ? Gt(e, n) : e.kind === "category" ? Zt(e, n) : `<g data-part="cause-card" fill="${m(e.fill)}" stroke="${m(e.stroke)}" stroke-opacity=".4" stroke-width=".8">${dt(e)}</g>`
  ).join("");
  return `${Yt(s, n)}${r}${Ot(s, n)}${o}${t}`;
}
function Vt({ width: n, height: s, theme: r }) {
  const { backgroundPattern: o, patternColor: t } = r;
  if (o === "plain") return "";
  const e = Math.max(24, Math.ceil(Math.max(n, s) / 512)), l = Math.min(e, n) / 2, i = Math.min(e, s) / 2, c = [];
  for (let d = i; d < s; d += e)
    c.push(`M${o === "dots" ? l : 0} ${d}H${n}`);
  if (o === "grid")
    for (let d = l; d < n; d += e) c.push(`M${d} 0V${s}`);
  const a = o === "dots" ? `stroke-width="2.5" stroke-opacity=".2" stroke-linecap="round" stroke-dasharray="0 ${e}"` : 'stroke-width="1" stroke-opacity=".1"';
  return `<path data-background-pattern="${o}" d="${c.join("")}" fill="none" stroke="${m(t)}" ${a}/>`;
}
function Ut(n, s = "ocean", r = {}) {
  const o = _t(n, s, r), { width: t, height: e, theme: l } = o, i = Xt(o), c = o.labels.map(
    (a) => `<text x="${a.x}" y="${a.y}" fill="${m(a.color)}" font-size="${a.size}" font-weight="${a.weight}" text-anchor="${a.anchor}">${a.lines.map((d, f) => `<tspan x="${a.x}" dy="${f === 0 ? 0 : a.size * 1.4}">${m(d)}</tspan>`).join("")}</text>`
  ).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${t}" height="${e}" viewBox="0 0 ${t} ${e}" role="img" aria-label="${m(n.label)}" style="display:block;max-width:100%;height:auto;max-height:100%" font-family="${m(l.fontFamily)}"><title>${m(n.label)} — 鱼骨图</title><rect data-background="true" width="${t}" height="${e}" fill="${m(l.background)}"/>${Vt(o)}${i}${c}</svg>`;
}
async function bt(n, s = {}) {
  const { format: r = "png", scale: o = 2, quality: t = 0.92 } = s;
  if (!["png", "jpeg", "webp", "svg"].includes(r))
    throw new Error(`不支持的图片格式：${r}`);
  if (!Number.isFinite(o) || o < 0.1 || o > 4)
    throw new Error("导出倍率必须在 0.1–4 之间");
  if (!Number.isFinite(t) || t < 0 || t > 1)
    throw new Error("图片质量必须在 0–1 之间");
  if (r === "svg" && !s.background)
    return new Blob([n], { type: "image/svg+xml;charset=utf-8" });
  if (typeof document > "u")
    throw new Error("位图导出需要浏览器环境；服务端可使用 renderFishboneSvg");
  const e = new DOMParser().parseFromString(n, "image/svg+xml");
  if (e.querySelector("parsererror")) throw new Error("SVG 格式错误");
  const l = e.documentElement;
  s.background && l.querySelector("[data-background]")?.setAttribute("fill", s.background);
  const i = new XMLSerializer().serializeToString(l);
  if (r === "svg") return new Blob([i], { type: "image/svg+xml;charset=utf-8" });
  const c = Math.ceil(Number(l.getAttribute("width")) * o), a = Math.ceil(Number(l.getAttribute("height")) * o);
  if (!Number.isFinite(c) || !Number.isFinite(a) || c < 1 || a < 1 || c > 16384 || a > 16384 || c * a > 32e6)
    throw new Error("图片尺寸过大，请降低导出倍率或改用 SVG");
  await document.fonts?.ready;
  const d = URL.createObjectURL(new Blob([i], { type: "image/svg+xml;charset=utf-8" }));
  try {
    const f = new Image();
    await new Promise((w, R) => {
      f.onload = () => w(), f.onerror = () => R(new Error("图片渲染失败")), f.src = d;
    });
    const $ = document.createElement("canvas");
    $.width = c, $.height = a;
    const u = $.getContext("2d");
    if (!u) throw new Error("浏览器不支持 Canvas 2D");
    (r === "jpeg" || s.background) && (u.fillStyle = s.background ?? "#ffffff", u.fillRect(0, 0, c, a)), u.drawImage(f, 0, 0, c, a);
    const C = `image/${r}`, x = await new Promise(
      (w, R) => $.toBlob(
        (Y) => Y ? w(Y) : R(new Error("图片编码失败")),
        C,
        t
      )
    );
    if (x.type !== C)
      throw new Error(`当前浏览器不支持 ${r.toUpperCase()} 编码，请选择 PNG 或 SVG`);
    return x;
  } finally {
    URL.revokeObjectURL(d);
  }
}
async function Ht(n, s = {}) {
  if (typeof document > "u") throw new Error("下载需要浏览器环境");
  const r = await bt(n, s), o = URL.createObjectURL(r), t = document.createElement("a"), e = (s.filename ?? "fishbone").replace(/[<>:"/\\|?*\u0000-\u001f]/g, "-").replace(/\.(png|jpe?g|webp|svg)$/i, "") || "fishbone";
  t.href = o, t.download = `${e}.${s.format ?? "png"}`, document.body.append(t), t.click(), t.remove(), setTimeout(() => URL.revokeObjectURL(o), 1e3);
}
const ft = { x: 0, y: 0 };
function qt(n, s) {
  const r = Mt(null), o = At({ ...ft, scale: 1 }), t = Mt(!1);
  function e(d) {
    const { x: f, y: $, scale: u } = o.value;
    d.x === f && d.y === $ && d.scale === u || (o.value = d, s({ ...d }));
  }
  function l(d, f, $) {
    const u = Math.min(4, Math.max(0.5, $)), C = u / o.value.scale;
    e({
      x: f.x - (d.x - o.value.x) * C,
      y: f.y - (d.y - o.value.y) * C,
      scale: u
    });
  }
  function i(d) {
    n.value && Number.isFinite(d) && l(ft, ft, d);
  }
  function c() {
    e({ ...ft, scale: 1 });
  }
  function a(d) {
    const f = /* @__PURE__ */ new Map();
    function $(p) {
      const k = d.getBoundingClientRect();
      return {
        x: p.clientX - k.left - k.width / 2,
        y: p.clientY - k.top - k.height / 2
      };
    }
    function u() {
      const [p, k] = f.values();
      return k ? {
        x: (p.x + k.x) / 2,
        y: (p.y + k.y) / 2,
        distance: Math.hypot(p.x - k.x, p.y - k.y)
      } : { ...p, distance: 0 };
    }
    function C(p) {
      if (!(p.button !== 0 || f.size >= 2)) {
        p.preventDefault(), f.set(p.pointerId, $(p)), t.value = !0;
        try {
          d.setPointerCapture(p.pointerId);
        } catch {
        }
      }
    }
    function x(p) {
      f.delete(p) && (t.value = f.size > 0, d.hasPointerCapture?.(p) && d.releasePointerCapture(p));
    }
    function w(p) {
      x(p.pointerId);
    }
    function R(p) {
      d.hasPointerCapture?.(p.pointerId) || w(p);
    }
    function Y(p) {
      if (!f.has(p.pointerId)) return;
      if (p.pointerType === "mouse" && !(p.buttons & 1)) return w(p);
      const k = u();
      f.set(p.pointerId, $(p));
      const Q = u(), g = k.distance ? Q.distance / k.distance : 1;
      l(k, Q, o.value.scale * g);
    }
    function Z(p) {
      if (!p.deltaX && !p.deltaY) return;
      p.preventDefault();
      const k = p.deltaMode === 1 ? 16 : p.deltaMode === 2 ? d.clientHeight : 1;
      if (p.shiftKey || Math.abs(p.deltaX) > Math.abs(p.deltaY))
        e({
          ...o.value,
          x: o.value.x - (p.deltaX || p.deltaY) * k,
          y: o.value.y - (p.shiftKey ? 0 : p.deltaY * k)
        });
      else {
        const Q = $(p);
        l(Q, Q, o.value.scale * 1.15 ** (-p.deltaY * k / 100));
      }
    }
    const X = new AbortController(), A = { signal: X.signal };
    return d.addEventListener("pointerdown", C, A), d.addEventListener("pointermove", Y, A), d.addEventListener("pointerup", w, A), d.addEventListener("pointercancel", w, A), d.addEventListener("pointerleave", R, A), d.addEventListener("lostpointercapture", w, A), d.addEventListener("wheel", Z, { ...A, passive: !1 }), d.addEventListener("dblclick", c, A), () => {
      X.abort();
      for (const p of f.keys()) x(p);
    };
  }
  return xt([r, n], ([d, f], $, u) => {
    f || c(), d && f && u(a(d));
  }), { viewport: r, view: o, dragging: t, zoomTo: i, resetView: c };
}
const Jt = {
  key: 0,
  role: "alert",
  style: { padding: "24px", color: "#b42318" }
}, Kt = ["innerHTML"], te = /* @__PURE__ */ Lt({
  __name: "FishboneDiagram",
  props: {
    data: {},
    preset: { default: "ocean" },
    theme: { default: () => ({}) },
    interactive: { type: Boolean, default: !0 }
  },
  emits: ["error", "exported", "view-change"],
  setup(n, { expose: s, emit: r }) {
    const o = n, t = r, e = wt(() => {
      try {
        const x = Ut(o.data, o.preset, o.theme), w = o.theme.background ?? pt[o.preset].background;
        return { svg: x, background: w === "none" || w === "transparent" ? void 0 : w, error: null };
      } catch (x) {
        return { svg: "", error: x instanceof Error ? x : new Error(String(x)) };
      }
    });
    xt(
      () => e.value.error,
      (x) => {
        x && t("error", x);
      },
      { immediate: !0 }
    );
    const l = wt(() => o.interactive && !e.value.error), { viewport: i, view: c, dragging: a, resetView: d, zoomTo: f } = qt(
      l,
      (x) => t("view-change", x)
    );
    function $() {
      if (e.value.error) throw e.value.error;
      return e.value.svg;
    }
    async function u(x) {
      try {
        const w = await bt($(), x);
        return t("exported", w), w;
      } catch (w) {
        throw t("error", w), w;
      }
    }
    async function C(x) {
      try {
        await Ht($(), x);
      } catch (w) {
        throw t("error", w), w;
      }
    }
    return s({ getSvg: $, exportImage: u, download: C, resetView: d, zoomTo: f }), (x, w) => (it(), st("div", {
      ref_key: "viewport",
      ref: i,
      class: "fishbone-diagram",
      style: St([
        { "min-width": "0", "min-height": "0", overflow: "hidden" },
        l.value && at(i) ? {
          backgroundColor: e.value.background,
          cursor: at(a) ? "grabbing" : "grab",
          touchAction: "none",
          userSelect: "none"
        } : void 0
      ])
    }, [
      e.value.error ? (it(), st("div", Jt, Ft(e.value.error.message), 1)) : (it(), st("div", {
        key: 1,
        class: "fishbone-canvas",
        style: St([{ display: "flex", "align-items": "center", "justify-content": "center", width: "100%", height: "100%", "transform-origin": "center center" }, {
          transform: l.value ? `translate(${at(c).x}px, ${at(c).y}px) scale(${at(c).scale})` : void 0
        }]),
        innerHTML: e.value.svg
      }, null, 12, Kt))
    ], 4));
  }
}), ut = (n, s, r, o) => ({
  fill: n,
  stroke: s,
  textColor: r,
  fontFamily: o,
  fontSize: 15,
  fontWeight: 500,
  lineWidth: 1.5,
  radius: 10
}), Et = {
  ocean: ["#f0f9f7", "#a3d5cb", "#246f65", "#fff7e6", "#e3bd72", "#886225", "#f1f5fa", "#94a3b8"],
  classic: ["#ffffff", "#a1a1aa", "#3f3f46", "#f4f4f5", "#71717a", "#3f3f46", "#fafafa", "#71717a"],
  forest: ["#f1f7ed", "#a6c292", "#49683d", "#faf6df", "#c4b174", "#756435", "#f5f9f0", "#89a38a"],
  sunset: ["#fff1e9", "#e9b7a0", "#99634e", "#fff5d9", "#e8c581", "#9c7937", "#fff8f3", "#b99c94"],
  midnight: ["#263d46", "#54857e", "#d7f7ed", "#4a402c", "#ae9667", "#ffe9b1", "#202c3a", "#94a3b8"]
}, ee = Object.fromEntries(
  Object.keys(Et).map((n) => {
    const s = pt[n], r = Et[n], o = n === "midnight";
    return [
      n,
      {
        background: s.background,
        fontFamily: s.fontFamily,
        fontSize: 15,
        activity: ut(r[0], r[1], r[2], s.fontFamily),
        decision: ut(r[3], r[4], r[5], s.fontFamily),
        start: ut(
          o ? "#1c6f61" : "#148b78",
          o ? "#6cc9ad" : "#148b78",
          "#ffffff",
          s.fontFamily
        ),
        end: ut(
          o ? "#38485c" : "#edf1f6",
          o ? "#8393a8" : "#b9c6d5",
          o ? "#dfe7f0" : "#526477",
          s.fontFamily
        ),
        region: {
          fill: r[6],
          stroke: o ? "#42546b" : "#dfe8ed",
          titleColor: s.textColor,
          textColor: r[7]
        },
        edge: {
          stroke: o ? "#9eb5c9" : "#8a9eaf",
          textColor: o ? "#ccdce9" : "#677d90",
          lineWidth: 1.6,
          dashed: !1,
          arrow: !0
        }
      }
    ];
  })
);
function gt(n, s) {
  if (!n || typeof n != "object" || Array.isArray(n)) throw new Error("样式必须为对象");
  const r = s === "shape" ? ["fill", "stroke", "textColor", "fontFamily"] : s === "region" ? ["fill", "stroke", "titleColor", "textColor"] : ["stroke", "textColor"], o = s === "shape" ? { fontSize: [10, 32], fontWeight: [100, 900], lineWidth: [0.5, 8], radius: [0, 40] } : s === "edge" ? { lineWidth: [0.5, 8] } : {};
  for (const [t, e] of Object.entries(n))
    if (e !== void 0)
      if (r.includes(t)) {
        if (typeof e != "string" || !e.trim() || e.length > 200)
          throw new Error(`${t} 必须是长度不超过 200 的非空字符串`);
      } else if (t in o) {
        const [l, i] = o[t];
        if (typeof e != "number" || !Number.isFinite(e) || e < l || e > i)
          throw new Error(`${t} 必须在 ${l}–${i} 之间`);
      } else if (s === "edge" && ["dashed", "arrow"].includes(t)) {
        if (typeof e != "boolean") throw new Error(`${t} 必须为布尔值`);
      } else throw new Error(`未知样式字段：${t}`);
}
function oe(n = "ocean", s = {}) {
  const r = ee[n];
  if (!r) throw new Error(`未知流程图主题：${n}`);
  if (!s || typeof s != "object" || Array.isArray(s))
    throw new Error("theme 必须为对象");
  const o = ne(r);
  for (const [t, e] of Object.entries(s))
    if (e !== void 0)
      if (["activity", "decision", "start", "end", "region", "edge"].includes(t))
        gt(e, t === "region" ? "region" : t === "edge" ? "edge" : "shape"), Object.assign(o[t], It(e));
      else if (t === "background" || t === "fontFamily") {
        if (typeof e != "string" || !e.trim() || e.length > 200)
          throw new Error(`${t} 必须为非空字符串`);
        o[t] = e;
      } else if (t === "fontSize") {
        if (typeof e != "number" || !Number.isFinite(e) || e < 10 || e > 32)
          throw new Error("fontSize 必须在 10–32 之间");
        o.fontSize = e;
      } else throw new Error(`未知主题字段：${t}`);
  for (const t of ["activity", "decision", "start", "end"])
    o[t].fontFamily = s[t]?.fontFamily ?? o.fontFamily, o[t].fontSize = s[t]?.fontSize ?? o.fontSize;
  return o;
}
function It(n) {
  return Object.fromEntries(Object.entries(n).filter(([, s]) => s !== void 0));
}
function ne(n) {
  return JSON.parse(JSON.stringify(n));
}
const re = {
  showTitle: !1,
  maxNodesPerColumn: 5,
  nodeWidth: 220,
  maxNodeWidth: 360,
  maxNodeHeight: 320,
  columnGap: 64,
  rowGap: 54,
  regionGap: 56,
  padding: 40,
  optimizeAlignment: !0,
  balanceRegions: !0,
  terminalPlacement: "aligned"
};
function ie(n = {}) {
  if (!n || typeof n != "object" || Array.isArray(n))
    throw new Error("布局参数必须为对象");
  const s = { ...re, ...It(n) }, r = {
    maxNodesPerColumn: [1, 20],
    nodeWidth: [160, 360],
    maxNodeWidth: [120, 600],
    maxNodeHeight: [64, 600],
    columnGap: [48, 200],
    rowGap: [48, 200],
    regionGap: [48, 200],
    padding: [32, 120]
  };
  for (const [o, t] of Object.entries(s))
    if (o in r) {
      const [e, l] = r[o];
      if (typeof t != "number" || !Number.isFinite(t) || t < e || t > l || !Number.isInteger(t))
        throw new Error(`${o} 必须是 ${e}–${l} 的整数`);
    } else if (["showTitle", "optimizeAlignment", "balanceRegions"].includes(o)) {
      if (typeof t != "boolean") throw new Error(`${o} 必须为布尔值`);
    } else if (o === "terminalPlacement") {
      if (!["aligned", "left", "auto"].includes(String(t)))
        throw new Error("terminalPlacement 必须为 aligned / left / auto");
    } else throw new Error(`未知布局参数：${o}`);
  return s;
}
const mt = { nodes: 200, edges: 400, regions: 30, labelLength: 120 }, se = ["auto", "top", "right", "bottom", "left"];
function $t(n, s) {
  if (!n || typeof n != "object" || Array.isArray(n))
    throw new Error(`${s} 必须为对象`);
}
function lt(n, s, r = !1) {
  if (!(n === void 0 && r) && (typeof n != "string" || !n.trim() || Array.from(n).length > 120))
    throw new Error(`${s} 必须是 1–120 字符的非空字符串`);
}
function rt(n, s) {
  if (typeof n != "string" || !n.trim() || n.length > 100)
    throw new Error(`${s} 必须是 1–100 字符的 ID`);
}
function ae(n) {
  if ($t(n, "data"), n.version !== 1) throw new Error("流程图 data.version 必须为 1");
  if (lt(n.title, "title", !0), !Array.isArray(n.nodes) || n.nodes.length > mt.nodes)
    throw new Error("nodes 必须是数组，最多 200 个节点");
  if (!Array.isArray(n.edges) || n.edges.length > mt.edges)
    throw new Error("edges 必须是数组，最多 400 条连线");
  if (n.regions !== void 0 && (!Array.isArray(n.regions) || n.regions.length > mt.regions))
    throw new Error("regions 必须是数组，最多 30 个区域");
  const s = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), t = /* @__PURE__ */ new Set();
  for (const e of n.regions ?? []) {
    if ($t(e, "region"), rt(e.id, "region.id"), lt(e.label, "region.label"), lt(e.description, "region.description", !0), s.has(e.id)) throw new Error(`区域 ID 重复：${e.id}`);
    s.add(e.id), e.style !== void 0 && gt(e.style, "region");
  }
  for (const e of n.nodes) {
    if ($t(e, "node"), rt(e.id, "node.id"), lt(e.label, "node.label"), r.has(e.id)) throw new Error(`节点 ID 重复：${e.id}`);
    if (r.add(e.id), !["start", "end", "activity", "decision"].includes(String(e.type)))
      throw new Error(`节点 ${e.id} 的 type 无效`);
    if (e.regionId !== void 0 && (rt(e.regionId, "node.regionId"), !s.has(e.regionId)))
      throw new Error(`节点 ${e.id} 引用了不存在的区域 ${e.regionId}`);
    if (e.type === "start" || e.type === "end") {
      if (t.has(e.type)) throw new Error(`最多支持一个 ${e.type} 节点`);
      if (t.add(e.type), e.regionId !== void 0) throw new Error("开始/结束是全局节点，不设置 regionId");
    }
    if (e.shape !== void 0 && (e.type !== "activity" || !["rectangle", "ellipse"].includes(String(e.shape))))
      throw new Error("shape 仅用于 activity，支持 rectangle / ellipse");
    if (e.order !== void 0 && (typeof e.order != "number" || !Number.isFinite(e.order)))
      throw new Error("node.order 必须是有限数值");
    e.style !== void 0 && gt(e.style, "shape");
  }
  for (const e of n.edges) {
    if ($t(e, "edge"), rt(e.source, "edge.source"), rt(e.target, "edge.target"), lt(e.label, "edge.label", !0), !r.has(e.source) || !r.has(e.target))
      throw new Error(`连线 ${e.source} → ${e.target} 引用了不存在的节点`);
    if (e.id !== void 0) {
      if (rt(e.id, "edge.id"), o.has(e.id)) throw new Error(`连线 ID 重复：${e.id}`);
      o.add(e.id);
    }
    for (const l of ["sourcePort", "targetPort"])
      if (e[l] !== void 0 && !se.includes(String(e[l])))
        throw new Error(`${l} 必须是 auto / top / right / bottom / left`);
    if (e.source === e.target && e.sourcePort && e.sourcePort !== "auto" && e.sourcePort === e.targetPort)
      throw new Error("自环连接需使用不同端口，或使用自动端口");
    e.style !== void 0 && gt(e.style, "edge");
  }
}
const ct = 12;
function le(n, s) {
  return n.x > s.x - ct && n.x < s.x + s.width + ct && n.y > s.y - ct && n.y < s.y + s.height + ct;
}
function ce(n, s, r, o = 0) {
  const t = r.x - o, e = r.x + r.width + o, l = r.y - o, i = r.y + r.height + o;
  return n.x === s.x ? n.x > t && n.x < e && Math.max(n.y, s.y) > l && Math.min(n.y, s.y) < i : n.y === s.y ? n.y > l && n.y < i && Math.max(n.x, s.x) > t && Math.min(n.x, s.x) < e : !0;
}
function de(n, s) {
  return n.x < s.x + s.width && n.x + n.width > s.x && n.y < s.y + s.height && n.y + n.height > s.y;
}
function Wt(n, s) {
  const r = { x: n.x + n.width / 2, y: n.y + n.height / 2 };
  s === "left" && (r.x = n.x), s === "right" && (r.x = n.x + n.width), s === "top" && (r.y = n.y), s === "bottom" && (r.y = n.y + n.height);
  const o = { ...r };
  return s === "left" && (o.x -= 18), s === "right" && (o.x += 18), s === "top" && (o.y -= 18), s === "bottom" && (o.y += 18), { point: r, stem: o };
}
function he(n, s, r) {
  let o, t;
  n.node.id === s.node.id ? (o = "right", t = "bottom") : n.node.type === "start" || s.node.type === "end" ? (o = "bottom", t = "top") : n.x + n.width / 2 === s.x + s.width / 2 ? (o = n.y < s.y ? "bottom" : "top", t = n.y < s.y ? "top" : "bottom") : (o = n.x < s.x ? "right" : "left", t = n.x < s.x ? "left" : "right");
  const e = r.sourcePort && r.sourcePort !== "auto", l = r.targetPort && r.targetPort !== "auto";
  return e && (o = r.sourcePort), l && (t = r.targetPort), n.node.id === s.node.id && o === t && (l ? e || (o = t === "right" ? "bottom" : "right") : t = o === "right" ? "bottom" : "right"), [o, t];
}
class fe {
  values = [];
  push(s) {
    const r = this.values;
    r.push(s);
    let o = r.length - 1;
    for (; o > 0; ) {
      const t = o - 1 >> 1;
      if (r[t].score <= s.score) break;
      r[o] = r[t], o = t;
    }
    r[o] = s;
  }
  pop() {
    const s = this.values, r = s[0], o = s.pop();
    if (!r || !o || !s.length) return r;
    let t = 0;
    for (; t * 2 + 1 < s.length; ) {
      let e = t * 2 + 1;
      if (e + 1 < s.length && s[e + 1].score < s[e].score && e++, s[e].score >= o.score) break;
      s[t] = s[e], t = e;
    }
    return s[t] = o, r;
  }
}
function ue(n) {
  const s = [];
  for (const r of n) {
    const o = s.at(-1), t = s.at(-2);
    o && o.x === r.x && o.y === r.y || (t && o && (t.x === o.x && o.x === r.x || t.y === o.y && o.y === r.y) && s.pop(), s.push(r));
  }
  return s;
}
function $e(n, s, r, o, t, e) {
  const l = new Map(n.map((g) => [g.node.id, g])), i = s.map((g) => ({
    x: g.x + 10,
    y: g.y + 8,
    width: g.width - 20,
    height: g.headerHeight - 12
  })), c = [...n, ...i], a = r.map((g) => {
    const y = l.get(g.source), M = l.get(g.target), [v, I] = he(y, M, g);
    return { edge: g, a: y, b: M, from: Wt(y, v), to: Wt(M, I) };
  }), d = /* @__PURE__ */ new Set([12, o - 12]), f = /* @__PURE__ */ new Set([12, t - 12]);
  for (const g of c)
    d.add(g.x - 18), d.add(g.x + g.width + 18), d.add(g.x + g.width / 2), f.add(g.y - 18), f.add(g.y + g.height + 18), f.add(g.y + g.height / 2);
  for (const { from: g, to: y } of a)
    for (const M of [g.stem, y.stem])
      d.add(M.x), f.add(M.y);
  const $ = [...d].sort((g, y) => g - y), u = [...f].sort((g, y) => g - y), C = new Map($.map((g, y) => [g, y])), x = new Map(u.map((g, y) => [g, y])), w = $.length, R = u.length, Y = w * R, Z = new Uint8Array(Y);
  for (let g = 0; g < R; g++)
    for (let y = 0; y < w; y++) {
      const M = { x: $[y], y: u[g] };
      c.some((v) => le(M, v)) && (Z[g * w + y] = 1);
    }
  const X = /* @__PURE__ */ new Map(), A = /* @__PURE__ */ new Map(), p = (g) => ({
    x: $[g % w],
    y: u[Math.floor(g / w)]
  });
  function k(g) {
    if (X.has(g)) return X.get(g);
    const y = g % w, M = Math.floor(g / w), v = p(g), I = [
      [y - 1, M, 1],
      [y + 1, M, 1],
      [y, M - 1, 2],
      [y, M + 1, 2]
    ], j = [];
    for (const [N, E, B] of I) {
      if (N < 0 || E < 0 || N >= w || E >= R) continue;
      const W = E * w + N, z = p(W);
      Z[W] || c.some((O) => ce(v, z, O, ct)) || j.push({
        index: W,
        direction: B,
        distance: Math.abs(v.x - z.x) + Math.abs(v.y - z.y),
        key: `${Math.min(g, W)}:${Math.max(g, W)}`
      });
    }
    return X.set(g, j), j;
  }
  const Q = [];
  return a.map(({ edge: g, a: y, b: M, from: v, to: I }) => {
    const j = x.get(v.stem.y) * w + C.get(v.stem.x), N = x.get(I.stem.y) * w + C.get(I.stem.x), E = new Float64Array(Y * 3).fill(1 / 0), B = new Int32Array(Y * 3).fill(-1), W = new fe(), z = j * 3;
    E[z] = 0, W.push({ state: z, score: 0 });
    let O = -1;
    for (; ; ) {
      const b = W.pop();
      if (!b) break;
      const _ = Math.floor(b.state / 3), L = b.state % 3, G = p(_), F = Math.abs(G.x - I.stem.x) + Math.abs(G.y - I.stem.y);
      if (!(b.score > E[b.state] + F + 1e-3)) {
        if (_ === N) {
          O = b.state;
          break;
        }
        for (const h of k(_)) {
          const S = h.index * 3 + h.direction, H = E[b.state] + h.distance + (L && L !== h.direction ? 22 : 0) + (A.get(h.key) ?? 0) * (h.distance * 0.7 + 14);
          if (H < E[S]) {
            E[S] = H, B[S] = b.state;
            const P = p(h.index);
            W.push({
              state: S,
              score: H + Math.abs(P.x - I.stem.x) + Math.abs(P.y - I.stem.y)
            });
          }
        }
      }
    }
    if (O < 0)
      throw new Error(
        `无法为 ${g.source} → ${g.target} 找到避障路径，请增大节点/区域间距或调整连接端口`
      );
    const U = [];
    let V = O;
    for (; V >= 0; ) {
      const b = Math.floor(V / 3);
      U.push(p(b));
      const _ = B[V];
      if (_ >= 0) {
        const L = Math.floor(_ / 3), G = `${Math.min(b, L)}:${Math.max(b, L)}`;
        A.set(G, (A.get(G) ?? 0) + 1);
      }
      V = _;
    }
    U.reverse();
    const q = ue([v.point, ...U, I.point]), ot = { ...e.edge, ...g.style }, K = { edge: g, points: q, style: ot };
    if (g.label) {
      const b = D(g.label, 120, 12), _ = Math.max(...b.map((F) => et(F, 12))) + 16, L = b.length * 17 + 8, G = q.slice(1).map((F, h) => ({ a: q[h], b: F })).sort(
        (F, h) => Math.abs(h.a.x - h.b.x) + Math.abs(h.a.y - h.b.y) - (Math.abs(F.a.x - F.b.x) + Math.abs(F.a.y - F.b.y))
      );
      t: for (const F of G)
        for (const h of [0.5, 0.3, 0.7])
          for (const S of [0, -L - 6, L + 6]) {
            const H = {
              x: F.a.x + (F.b.x - F.a.x) * h,
              y: F.a.y + (F.b.y - F.a.y) * h
            }, P = {
              x: H.x - _ / 2,
              y: H.y - L / 2 + S,
              width: _,
              height: L
            };
            if (!(P.x < 4 || P.y < 4 || P.x + P.width > o - 4 || P.y + P.height > t - 4 || [...c, ...Q].some((tt) => de(P, tt)))) {
              K.label = { ...P, lines: b }, Q.push(P);
              break t;
            }
          }
      if (!K.label)
        throw new Error(
          `连线 ${g.source} → ${g.target} 标注空间不足，请缩短标注或增大布局间距`
        );
    }
    return K;
  });
}
function ge(n, s, r, o) {
  const t = n.type === "start" || n.type === "end", e = n.type === "decision" ? 2 : n.shape === "ellipse" ? 1.6 : 1, l = t ? 22 : n.type === "decision" || n.shape === "ellipse" ? 28 : 32, i = t ? 44 : n.type === "decision" ? 90 : n.shape === "ellipse" ? 72 : 64, c = r * (n.type === "decision" ? 0.47 : n.shape === "ellipse" ? 0.68 : 0.8);
  let a = s.fontSize, d = D(n.label, c, a);
  const f = () => Math.ceil(Math.max(i, d.length * a * 1.45 * e + l));
  for (; f() > o && a > 10; )
    a = Math.max(10, a - 1), d = D(n.label, c, a);
  const $ = Math.max(1, Math.floor((o - l) / (a * 1.45 * e)));
  if (d.length > $) {
    d = d.slice(0, $);
    let u = d.at(-1);
    for (; u && et(u + "…", a) > c; )
      u = Array.from(u).slice(0, -1).join("");
    d[d.length - 1] = u + "…";
  }
  return { lines: d, height: Math.min(o, f()), style: { ...s, fontSize: a } };
}
function pe(n, s) {
  const r = new Set(n.map((c) => c.id)), o = new Map(n.map((c) => [c.id, 0])), t = s.filter(
    (c) => c.source !== c.target && r.has(c.source) && r.has(c.target)
  );
  for (const c of t) o.set(c.target, o.get(c.target) + 1);
  const e = (c, a) => (c.order ?? n.indexOf(c)) - (a.order ?? n.indexOf(a)), l = n.filter((c) => o.get(c.id) === 0).sort(e), i = [];
  for (; l.length; ) {
    const c = l.shift();
    i.push(c);
    for (const a of t.filter((d) => d.source === c.id))
      o.set(a.target, o.get(a.target) - 1), o.get(a.target) === 0 && (l.push(n.find((d) => d.id === a.target)), l.sort(e));
  }
  return [...i, ...n.filter((c) => !i.includes(c)).sort(e)];
}
function ye(n, s, r) {
  const o = new Map(n.flat().map((l) => [l.node.id, l])), t = /* @__PURE__ */ new Map();
  for (const l of s)
    for (const i of /* @__PURE__ */ new Set([l.source, l.target])) {
      const c = t.get(i) ?? [];
      c.push(l), t.set(i, c);
    }
  function e(l) {
    const i = new Set(l.flatMap((a) => t.get(a.node.id) ?? []));
    let c = 0;
    for (const a of i) {
      const d = o.get(a.source), f = o.get(a.target);
      !d || !f || (d.column !== f.column ? c += Math.abs(d.row - f.row) * 6 : (c += Math.abs(d.row - f.row) * 0.5, Math.sign(d.row - f.row) !== Math.sign(d.initialRow - f.initialRow) && (c += 40)));
    }
    for (const a of l) c += Math.abs(a.row - a.initialRow) * 0.25;
    return c;
  }
  for (let l = 0; l < 4; l++) {
    let i = !1;
    for (const c of l % 2 ? [...n].reverse() : n)
      for (const a of c)
        for (let d = 0; d < r; d++) {
          if (d === a.row) continue;
          const f = c.find((x) => x.row === d), $ = f ? [a, f] : [a], u = e($), C = a.row;
          if (a.row = d, f && (f.row = C), e($) < u - 0.01) {
            i = !0;
            break;
          }
          a.row = C, f && (f.row = d);
        }
    if (!i) break;
  }
}
function me(n, s = "ocean", r = {}, o = {}) {
  ae(n);
  const t = oe(s, r), e = ie(o), l = n.edges.filter((h) => h.label).map((h) => D(h.label, 120, 12)), i = Math.max(0, ...l.map((h) => h.length * 17.4 + 8)), c = Math.max(0, ...l.flat().map((h) => et(h, 12) + 16)), a = {
    ...e,
    nodeWidth: Math.min(e.nodeWidth, e.maxNodeWidth),
    rowGap: Math.max(e.rowGap, i + 18),
    columnGap: Math.max(e.columnGap, c + 20),
    regionGap: Math.max(e.regionGap, c - 32)
  }, d = a.terminalPlacement !== "auto", f = d ? n.nodes.find((h) => h.type === "start") : void 0, $ = d ? n.nodes.find((h) => h.type === "end") : void 0, u = n.nodes.filter((h) => h !== f && h !== $), C = n.regions ?? [], x = u.filter((h) => !h.regionId), w = [
    ...x.length ? [{ region: void 0, nodes: x }] : [],
    ...C.map((h) => ({
      region: h,
      nodes: u.filter((S) => S.regionId === h.id)
    }))
  ], R = w.filter((h) => h.nodes.length).map((h) => h.nodes.length).sort((h, S) => h - S), Y = R.length ? R[Math.floor((R.length - 1) / 2)] : 1, Z = Math.max(
    1,
    Math.min(
      a.maxNodesPerColumn,
      a.balanceRegions ? Math.max(3, Y) : a.maxNodesPerColumn
    )
  );
  let X = 0;
  const A = [], p = w.map((h) => {
    const S = pe(h.nodes, n.edges), H = Math.max(1, Math.ceil(S.length / Z)), P = [];
    for (let tt = 0; tt < H; tt++) {
      const kt = S.slice(tt * Z, (tt + 1) * Z).map((Tt, ht) => ({
        node: Tt,
        column: X,
        row: tt % 2 ? Z - 1 - ht : ht,
        initialRow: tt % 2 ? Z - 1 - ht : ht
      }));
      P.push(kt), A.push(kt), X++;
    }
    return { ...h, count: H, cells: P.flat() };
  }), k = Math.max(1, ...A.flat().map((h) => h.row + 1));
  a.optimizeAlignment && ye(A, n.edges, k);
  const Q = new Map(
    n.nodes.map((h) => [
      h.id,
      ge(
        h,
        { ...t[h.type], ...h.style },
        a.nodeWidth,
        a.maxNodeHeight
      )
    ])
  ), g = new Map(n.nodes.map((h) => [h.id, Q.get(h.id).style])), y = new Map(n.nodes.map((h) => [h.id, Q.get(h.id).lines])), M = new Map(n.nodes.map((h) => [h.id, Q.get(h.id).height])), v = Math.max(64, ...u.map((h) => M.get(h.id))), I = Math.max(
    a.nodeWidth + a.padding * 2 + 52,
    a.padding * 2 + p.reduce(
      (h, S) => h + S.count * a.nodeWidth + (S.count - 1) * a.columnGap + 52,
      0
    ) + Math.max(0, p.length - 1) * a.regionGap
  ), j = n.title && a.showTitle ? D(n.title, I - a.padding * 2, 18).length * 26 + 22 : 0, N = Math.max(48, i + 18), E = f ? M.get(f.id) + N : 0, B = a.padding + j + E, W = 26;
  let z = a.padding;
  const O = [], U = [];
  let V = 44;
  for (const h of p)
    if (h.region) {
      const S = h.count * a.nodeWidth + (h.count - 1) * a.columnGap + W * 2;
      V = Math.max(
        V,
        D(h.region.label, S - 44, 16).length * 23 + (h.region.description ? D(h.region.description, S - 44, 12).length * 18 : 0) + 28
      );
    }
  const q = V + 28 + k * v + (k - 1) * a.rowGap + W;
  for (const h of p) {
    const S = h.count * a.nodeWidth + (h.count - 1) * a.columnGap + W * 2;
    U.push({ cells: h.cells, x: z + W }), h.region && O.push({
      region: h.region,
      x: z,
      y: B,
      width: S,
      height: q,
      style: { ...t.region, ...h.region.style },
      titleLines: D(h.region.label, S - 44, 16),
      descriptionLines: h.region.description ? D(h.region.description, S - 44, 12) : [],
      headerHeight: V,
      columns: h.count
    }), z += S + a.regionGap;
  }
  const ot = Math.max(
    a.nodeWidth + a.padding * 2 + 52,
    z - (p.length ? a.regionGap : 0) + a.padding
  ), K = B + V + 28, b = [];
  for (const h of U) {
    const S = h.cells[0]?.column ?? 0;
    for (const H of h.cells) {
      const P = M.get(H.node.id);
      b.push({
        node: H.node,
        x: h.x + (H.column - S) * (a.nodeWidth + a.columnGap),
        y: K + H.row * (v + a.rowGap) + (v - P) / 2,
        width: a.nodeWidth,
        height: P,
        style: g.get(H.node.id),
        lines: y.get(H.node.id),
        row: H.row,
        column: H.column
      });
    }
  }
  const _ = p.length ? B + q : a.padding + j + E, L = a.terminalPlacement === "left" ? a.padding + W : (ot - a.nodeWidth) / 2;
  f && b.push({
    node: f,
    x: L,
    y: a.padding + j,
    width: a.nodeWidth,
    height: M.get(f.id),
    style: g.get(f.id),
    lines: y.get(f.id),
    row: -1,
    column: -1
  }), $ && b.push({
    node: $,
    x: L,
    y: _ + N,
    width: a.nodeWidth,
    height: M.get($.id),
    style: g.get($.id),
    lines: y.get($.id),
    row: k,
    column: -1
  });
  const G = Math.max(
    180,
    _ + ($ ? N + M.get($.id) : 0) + a.padding
  ), F = $e(
    b,
    O,
    n.edges,
    ot,
    G,
    t
  );
  return {
    width: ot,
    height: G,
    nodes: b,
    regions: O,
    edges: F,
    theme: t,
    options: a
  };
}
function we(n) {
  const { x: s, y: r, width: o, height: t, style: e, node: l, lines: i } = n, c = s + o / 2, a = r + t / 2, d = `fill="${m(e.fill)}" stroke="${m(e.stroke)}" stroke-width="${e.lineWidth}"`;
  let f;
  l.type === "decision" ? f = `<polygon points="${c},${r} ${s + o},${a} ${c},${r + t} ${s},${a}" ${d}/>` : l.shape === "ellipse" ? f = `<ellipse cx="${c}" cy="${a}" rx="${o / 2}" ry="${t / 2}" ${d}/>` : f = `<rect x="${s}" y="${r}" width="${o}" height="${t}" rx="${l.type === "start" || l.type === "end" ? t / 2 : e.radius}" ${d}/>`;
  const $ = a - (i.length - 1) * e.fontSize * 0.725 + e.fontSize * 0.35, u = `<text x="${c}" y="${$}" text-anchor="middle" fill="${m(e.textColor)}" font-family="${m(e.fontFamily)}" font-size="${e.fontSize}" font-weight="${e.fontWeight}">${i.map((C, x) => `<tspan x="${c}" dy="${x ? e.fontSize * 1.45 : 0}">${m(C)}</tspan>`).join("")}</text>`;
  return `<g data-node-id="${m(l.id)}" data-node-type="${l.type}"><title>${m(l.label)}</title>${f}${u}</g>`;
}
function xe(n) {
  const { points: s, style: r } = n;
  let o = "";
  if (r.arrow && s.length > 1) {
    const t = s.at(-1), e = s.at(-2), l = 7 + r.lineWidth, i = Math.sign(t.x - e.x), c = Math.sign(t.y - e.y), a = t.x - i * l, d = t.y - c * l;
    o = `<polygon points="${t.x},${t.y} ${a + c * l * 0.45},${d - i * l * 0.45} ${a - c * l * 0.45},${d + i * l * 0.45}" fill="${m(r.stroke)}"/>`;
  }
  return `<g data-edge-source="${m(n.edge.source)}" data-edge-target="${m(n.edge.target)}"><path d="${s.map((t, e) => `${e ? "L" : "M"}${t.x} ${t.y}`).join(" ")}" fill="none" stroke="${m(r.stroke)}" stroke-width="${r.lineWidth}" stroke-linejoin="round" stroke-linecap="round"${r.dashed ? ' stroke-dasharray="6 5"' : ""}/>${o}</g>`;
}
function be(n, s = "ocean", r = {}, o = {}) {
  const t = me(n, s, r, o), e = n.title ?? "流程图", l = t.regions.map((a) => {
    const d = a.x + 22, f = a.y + 30;
    return `<g data-region-id="${m(a.region.id)}"><rect x="${a.x}" y="${a.y}" width="${a.width}" height="${a.height}" rx="16" fill="${m(a.style.fill)}" stroke="${m(a.style.stroke)}" stroke-width="1"/><rect x="${d}" y="${a.y + 18}" width="3" height="17" rx="1.5" fill="${m(a.style.titleColor)}" opacity=".55"/><text x="${d + 12}" y="${f}" font-size="16" font-weight="600" fill="${m(a.style.titleColor)}">${a.titleLines.map(($, u) => `<tspan x="${d + 12}" dy="${u ? 23 : 0}">${m($)}</tspan>`).join("")}</text>${a.descriptionLines.length ? `<text x="${d}" y="${f + a.titleLines.length * 23}" font-size="12" fill="${m(a.style.textColor)}">${a.descriptionLines.map(($, u) => `<tspan x="${d}" dy="${u ? 18 : 0}">${m($)}</tspan>`).join("")}</text>` : ""}</g>`;
  }).join(""), i = t.edges.filter((a) => a.label).map((a) => {
    const d = a.label, f = d.x + d.width / 2;
    return `<g data-edge-label="${m(a.edge.label)}"><rect x="${d.x}" y="${d.y}" width="${d.width}" height="${d.height}" rx="5" fill="${m(t.theme.background)}" stroke="${m(t.theme.region.stroke)}" stroke-width=".7"/><text x="${f}" y="${d.y + 16}" font-size="12" text-anchor="middle" fill="${m(a.style.textColor)}">${d.lines.map(($, u) => `<tspan x="${f}" dy="${u ? 17 : 0}">${m($)}</tspan>`).join("")}</text></g>`;
  }).join(""), c = n.title && t.options.showTitle ? `<text data-flow-title="true" x="${t.options.padding}" y="${t.options.padding + 18}" font-size="18" font-weight="600" fill="${m(t.theme.region.titleColor)}">${D(
    n.title,
    t.width - t.options.padding * 2,
    18
  ).map(
    (a, d) => `<tspan x="${t.options.padding}" dy="${d ? 26 : 0}">${m(a)}</tspan>`
  ).join("")}</text>` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${t.width}" height="${t.height}" viewBox="0 0 ${t.width} ${t.height}" role="img" aria-label="${m(e)}" style="display:block;max-width:100%;height:auto" font-family="${m(t.theme.fontFamily)}"><title>${m(e)} — 流程图</title><rect data-background="true" width="${t.width}" height="${t.height}" fill="${m(t.theme.background)}"/>${c}${l}${t.edges.map(xe).join("")}${t.nodes.map(we).join("")}${i}${n.nodes.length ? "" : `<text x="${t.width / 2}" y="${t.height / 2}" text-anchor="middle" fill="${m(t.theme.region.textColor)}">暂无节点，请添加活动或判断</text>`}</svg>`;
}
const ke = { class: "flowchart-diagram" }, Me = {
  key: 0,
  role: "alert",
  style: { padding: "24px", color: "#b42318" }
}, Se = ["innerHTML"], Ce = /* @__PURE__ */ Lt({
  __name: "FlowchartDiagram",
  props: {
    data: {},
    preset: { default: "ocean" },
    theme: { default: () => ({}) },
    options: { default: () => ({}) }
  },
  emits: ["error", "exported"],
  setup(n, { expose: s, emit: r }) {
    const o = n, t = r, e = wt(() => {
      try {
        return {
          svg: be(o.data, o.preset, o.theme, o.options),
          error: null
        };
      } catch (a) {
        return { svg: "", error: a instanceof Error ? a : new Error(String(a)) };
      }
    });
    xt(
      () => e.value.error,
      (a) => {
        a && t("error", a);
      },
      { immediate: !0 }
    );
    function l() {
      if (e.value.error) throw e.value.error;
      return e.value.svg;
    }
    async function i(a) {
      try {
        const d = await bt(l(), a);
        return t("exported", d), d;
      } catch (d) {
        throw t("error", d), d;
      }
    }
    async function c(a) {
      try {
        await Ht(l(), { filename: "flowchart", ...a });
      } catch (d) {
        throw t("error", d), d;
      }
    }
    return s({ getSvg: l, exportImage: i, download: c }), (a, d) => (it(), st("div", ke, [
      e.value.error ? (it(), st("div", Me, Ft(e.value.error.message), 1)) : (it(), st("div", {
        key: 1,
        innerHTML: e.value.svg
      }, null, 8, Se))
    ]));
  }
}), We = {
  install(n) {
    n.component("FishboneDiagram", te), n.component("FlowchartDiagram", Ce);
  }
};
export {
  mt as FLOWCHART_LIMITS,
  te as FishboneDiagram,
  Ce as FlowchartDiagram,
  nt as TREE_LIMITS,
  Rt as countNodes,
  We as default,
  re as defaultFlowchartOptions,
  Ht as downloadSvgImage,
  bt as exportSvgImage,
  Ct as fishboneAppearanceOptions,
  pt as fishboneThemes,
  ee as flowchartThemes,
  _t as layoutFishbone,
  me as layoutFlowchart,
  Ut as renderFishboneSvg,
  be as renderFlowchartSvg,
  ie as resolveFlowchartOptions,
  oe as resolveFlowchartTheme,
  Bt as resolveTheme,
  ae as validateFlowchart,
  Pt as validateTree
};
