import { ref as At, shallowRef as ee, watch as Ft, defineComponent as oe, computed as Yt, openBlock as ut, createElementBlock as gt, normalizeStyle as jt, unref as bt, toDisplayString as ne, useId as ce, withDirectives as de, vModelText as fe, createCommentVNode as he, nextTick as ue } from "vue";
const pt = { nodes: 500, depth: 12, labelLength: 120, headLabelLength: 500 };
function ge(n) {
  let s = 0;
  const i = /* @__PURE__ */ new WeakSet(), o = (e, t, l) => {
    if (!e || typeof e != "object" || Array.isArray(e))
      throw new Error(`${l} 必须是节点对象`);
    if (i.has(e)) throw new Error(`${l} 包含循环或重复节点引用`);
    if (i.add(e), ++s > pt.nodes) throw new Error(`最多支持 ${pt.nodes} 个节点`);
    if (t > pt.depth) throw new Error(`最多支持 ${pt.depth} 层树结构`);
    const r = e;
    if (typeof r.label != "string" || !r.label.trim())
      throw new Error(`${l}.label 必须是非空字符串`);
    const a = t === 1 ? pt.headLabelLength : pt.labelLength;
    if (Array.from(r.label).length > a) throw new Error(`${l}.label 最多 ${a} 个字符`);
    if (r.id !== void 0 && typeof r.id != "string")
      throw new Error(`${l}.id 必须是字符串`);
    if (r.children !== void 0) {
      if (!Array.isArray(r.children)) throw new Error(`${l}.children 必须是数组`);
      r.children.forEach((c, f) => o(c, t + 1, `${l}.children[${f}]`));
    }
  };
  o(n, 1, "data");
}
function $e(n) {
  return 1 + (n.children ?? []).reduce((s, i) => s + $e(i), 0);
}
const ie = { min: 240, max: 960 }, Xt = {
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
}, pe = {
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
function ye(n, s, i = 0) {
  const [o, e, t, l, r, a] = pe[n], c = Math.sqrt(Math.max(1, i / (2 * t))), f = s ?? Math.min(ie.max, Math.ceil(o * c));
  return {
    width: f,
    minHeight: e,
    textWidth: t * f / o,
    textCenter: l,
    textY: r,
    textHeightRatio: a
  };
}
function re(n, s, i, o, e, t) {
  const l = t === "curved" ? 60 * e * (1 - e) : t === "jointed" ? 18 * (1 - Math.abs(2 * e - 1)) : 0;
  return { x: n + (i - n) * e + l, y: s + (o - s) * e };
}
function at(n) {
  return { ...n, backgroundPattern: "plain", patternColor: n.spineColor };
}
const Tt = {
  ocean: at({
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
  mono: at({
    headStyle: "rounded",
    tailStyle: "chevron",
    spineStyle: "line",
    boneStyle: "straight",
    categoryStyle: "outline",
    causeStyle: "underline",
    background: "#ffffff",
    spineColor: "#2d3142",
    branchColors: ["#2d3142", "#4f5d75", "#8a94a6", "#5a6580", "#b8bfca"],
    textColor: "#2d3142",
    mutedColor: "#4f5d75",
    headBackground: "#ffffff",
    headTextColor: "#2d3142",
    fontFamily: '"Microsoft YaHei", sans-serif',
    fontSize: 14,
    lineWidth: 1.2,
    nodeRadius: 6
  }),
  classic: at({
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
  forest: at({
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
  sunset: at({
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
  midnight: at({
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
  industrial: at({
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
  print: at({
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
  ink: at({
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
  report: at({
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
function Ut(n) {
  return typeof n == "string" && n.trim() !== "" && !/url\s*\(/i.test(n);
}
function me(n = "ocean", s = {}) {
  if (typeof n != "string" || !Object.prototype.hasOwnProperty.call(Tt, n))
    throw new Error(`未知样式：${String(n)}`);
  if (!s || typeof s != "object" || Array.isArray(s))
    throw new Error("theme 必须为对象");
  const i = Tt[n], o = Object.fromEntries(
    Object.entries(s).filter(([, a]) => a !== void 0)
  ), e = { ...i, ...o };
  if (o.patternColor === void 0 && (e.patternColor = e.spineColor), !Array.isArray(e.branchColors) || !e.branchColors.length)
    throw new Error("branchColors 至少需要一种颜色");
  if (e.branchColors = [...e.branchColors], !e.branchColors.every(Ut)) throw new Error("branchColors 包含无效颜色");
  for (const a of Object.keys(
    Xt
  ))
    if (!Xt[a].includes(e[a]))
      throw new Error(`${a} 不支持样式：${String(e[a])}`);
  if (!["plain", "grid", "dots"].includes(e.backgroundPattern))
    throw new Error("backgroundPattern 必须为 plain / grid / dots");
  for (const a of [
    "background",
    "spineColor",
    "patternColor",
    "textColor",
    "mutedColor",
    "headBackground",
    "headTextColor"
  ])
    if (!Ut(e[a])) throw new Error(`${a} 必须是非空的本地颜色字符串`);
  if (typeof e.fontFamily != "string" || !e.fontFamily.trim())
    throw new Error("fontFamily 必须是非空字符串");
  const { headWidth: t } = e, { min: l, max: r } = ie;
  if (t !== void 0 && (!Number.isFinite(t) || t < l || t > r))
    throw new Error(`headWidth 必须是 ${l}–${r} 之间的有限数值`);
  for (const a of ["fontSize", "lineWidth", "nodeRadius"])
    if (!Number.isFinite(e[a]) || e[a] < (a === "nodeRadius" ? 0 : 0.1))
      throw new Error(`${a} 必须是有效正数`);
  if (e.fontSize > 40 || e.lineWidth > 12 || e.nodeRadius > 40)
    throw new Error("字体最大为 40，线宽最大为 12，圆角最大为 40");
  return e;
}
function it(n, s) {
  return Array.from(n).reduce((i, o) => {
    const e = /[MW@%]/.test(o) ? 1 : /[A-Z]/.test(o) ? 0.78 : /[\u0000-\u00ff]/.test(o) ? 0.65 : 1.05;
    return i + e * s;
  }, 0);
}
function Et(n, s, i) {
  const o = [];
  let e = "";
  for (const t of n)
    t === `
` || e && it(e + t, i) > s ? (o.push(e), e = t === `
` ? "" : t) : e += t;
  return o.push(e), o;
}
function xe(n, s = "ocean", i = {}) {
  ge(n);
  const o = me(s, i), { fontSize: e } = o, t = e * 1.4, l = (n.children ?? []).map((E, _) => {
    const G = [];
    let V = 0, I = 0;
    const W = ($, w, k) => {
      const C = Et($.label, 210, e), P = G.length;
      G.push({ node: $, depth: w, parent: k, text: C, offset: V }), V += C.length * t + 20, I = Math.max(I, w), $.children?.forEach((F) => W(F, w + 1, P));
    };
    return E.children?.forEach(($) => W($, 0, -1)), { node: E, index: _, rows: G, span: Math.max(145, V + 60), width: 400 + I * 20 };
  }), r = Math.max(145, ...l.filter((E) => E.index % 2 === 0).map((E) => E.span)), a = Math.max(
    145,
    ...l.filter((E) => E.index % 2 === 1).map((E) => E.span)
  ), c = e + 1, f = Math.max(
    78,
    ...l.map((E) => Et(E.node.label, 230, c).length * c * 1.4 + 48)
  ), h = e + 3, u = Math.max(
    ...n.label.split(`
`).map((E) => it(E, h))
  ), g = ye(o.headStyle, o.headWidth, u), p = Et(n.label, g.textWidth, h), x = Math.max(
    g.minHeight,
    (p.length * h * 1.4 + 12) / g.textHeightRatio
  ), d = Math.max(f + r, x / 2 + 20), y = Math.max(d + a + f, d + x / 2 + 20), M = [];
  for (let E = 0; E < Math.ceil(l.length / 2); E++)
    M.push(Math.max(l[E * 2]?.width ?? 0, l[E * 2 + 1]?.width ?? 0));
  const z = Math.max(850, M.reduce((E, _) => E + _, 0) + g.width + 130), v = z - g.width - 16, H = o.lineWidth * 0.65, b = [], L = [], N = [], Q = (E, _, G, V, I, W, $ = "connector") => b.push({ x1: E, y1: _, x2: G, y2: V, color: I, width: W, opacity: 1, kind: $ });
  Q(
    74,
    d,
    v + g.width * 0.22,
    d,
    o.spineColor,
    o.lineWidth + 1,
    "spine"
  );
  for (const E of l) {
    const _ = Math.floor(E.index / 2), G = 100 + M.slice(0, _).reduce((A, Z) => A + Z, 0), V = M[_], I = E.index % 2 === 0 ? -1 : 1, W = I === -1 ? r : a, $ = G + V - 18, w = $ - 135, k = d + I * W, C = o.branchColors[E.index % o.branchColors.length];
    Q($, d, w, k, C, o.lineWidth, "bone");
    const P = Et(E.node.label, 230, c), F = P.length * c * 1.4 + 32, T = I === -1 ? k - F - 8 : k + 8, R = Math.max(110, Math.min(294, it(E.node.label, c) + 64));
    N.push({
      kind: "category",
      direction: I,
      x: w - R / 2,
      y: T,
      width: R,
      height: F,
      fill: o.background,
      stroke: C,
      radius: o.nodeRadius
    }), L.push({
      x: w,
      y: T + c + 16 + (o.categoryStyle === "fin" ? I * 6 : 0),
      lines: P,
      color: C,
      size: c,
      weight: 600,
      anchor: "middle"
    });
    const U = I === -1 ? k + 26 : d + 30, O = E.rows.map((A) => ({
      x: G + A.depth * 20,
      y: U + A.offset
    }));
    E.rows.forEach((A, Z) => {
      const X = O[Z], q = X.y + A.text.length * t + 3;
      if (L.push({
        x: X.x + 5,
        y: X.y + e,
        lines: A.text,
        color: A.depth === 0 ? o.textColor : o.mutedColor,
        size: e,
        weight: 500,
        anchor: "start"
      }), A.parent === -1) {
        const et = re(
          $,
          d,
          w,
          k,
          Math.abs(q - d) / W,
          o.boneStyle
        ), B = Math.max(...A.text.map((J) => it(J, e)));
        o.causeStyle === "card" && N.push({
          kind: "cause",
          x: X.x - 2,
          y: X.y - 6,
          width: B + 18,
          height: A.text.length * t + 12,
          fill: o.background,
          stroke: C,
          radius: Math.min(o.nodeRadius, 8)
        }), Q(
          o.causeStyle === "card" ? X.x + B + 16 : X.x,
          q,
          et.x,
          q,
          C,
          H,
          "cause"
        );
      } else {
        const et = O[A.parent], B = E.rows[A.parent], J = et.y + B.text.length * t + 3, K = X.x - 10;
        Q(K, J, K, q, C, H), Q(
          K,
          q,
          X.x + Math.max(...A.text.map((rt) => it(rt, e))) + 8,
          q,
          C,
          H
        );
      }
    });
  }
  return N.push({
    kind: "head",
    x: v,
    y: d - x / 2,
    width: g.width,
    height: x,
    fill: o.headBackground,
    stroke: o.spineColor,
    radius: o.headStyle === "label" ? o.nodeRadius : o.nodeRadius + 4
  }), L.push({
    x: v + g.width * g.textCenter,
    y: d + x * (g.textY - 0.5) - (p.length - 1) * h * 0.7 + h * 0.3,
    lines: p,
    color: o.headTextColor,
    size: h,
    weight: 600,
    anchor: "middle"
  }), { width: z, height: y, lines: b, labels: L, boxes: N, theme: o };
}
function S(n) {
  return n.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").replace(
    /[&<>"']/g,
    (s) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[s]
  );
}
const D = (n, s = "") => `<path d="${n}" ${s}/>`, Pt = (n, s, i, o = "") => `<circle cx="${n}" cy="${s}" r="${i}" ${o}/>`, Ct = (n, s = n.radius) => `<rect x="${n.x}" y="${n.y}" width="${n.width}" height="${n.height}" rx="${s}"/>`;
function we(n, s) {
  const { x: i, y: o, width: e, height: t } = n, l = s.theme, r = (g, p) => `${i + e * g} ${o + t * p}`, a = l.headStyle, c = !["rounded", "label"].includes(a), f = `data-part="head" data-style="${a}" fill="${S(n.fill)}" stroke="${S(c ? l.headTextColor : n.stroke)}" stroke-opacity="${c ? 0.4 : 1}" stroke-width="${c ? Math.max(1, l.lineWidth * 0.65) : l.lineWidth}" stroke-linejoin="round"`;
  let h = "", u = "";
  if (a === "fish" ? u = `M${r(0.11, 0.12)} C${r(0.23, 0.035)} ${r(0.65, 0.12)} ${r(0.9, 0.36)} Q${r(0.975, 0.44)} ${r(0.985, 0.52)} C${r(0.76, 0.72)} ${r(0.38, 0.955)} ${r(0.13, 0.92)} Q${r(0.045, 0.91)} ${r(0.065, 0.8)} C${r(0.13, 0.61)} ${r(0.13, 0.4)} ${r(0.065, 0.23)} Q${r(0.045, 0.16)} ${r(0.11, 0.12)} Z` : a === "slim" ? u = `M${r(0.075, 0.5)} C${r(0.075, 0.25)} ${r(0.29, 0.12)} ${r(0.56, 0.13)} C${r(0.8, 0.14)} ${r(0.965, 0.32)} ${r(0.98, 0.5)} C${r(0.965, 0.68)} ${r(0.8, 0.86)} ${r(0.56, 0.87)} C${r(0.29, 0.88)} ${r(0.075, 0.75)} ${r(0.075, 0.5)} Z` : a === "shark" ? u = `M${r(0.085, 0.085)} C${r(0.31, 0.025)} ${r(0.76, 0.12)} ${r(0.98, 0.43)} L${r(0.74, 0.5)} Q${r(0.83, 0.58)} ${r(0.935, 0.61)} C${r(0.745, 0.845)} ${r(0.43, 0.96)} ${r(0.095, 0.935)} Q${r(0.17, 0.5)} ${r(0.085, 0.085)} Z` : a === "roundfish" ? u = `M${r(0.13, 0.045)} C${r(0.37, 0.065)} ${r(0.745, 0.21)} ${r(0.955, 0.42)} Q${r(1, 0.5)} ${r(0.955, 0.58)} C${r(0.745, 0.79)} ${r(0.37, 0.935)} ${r(0.13, 0.955)} Q${r(0.055, 0.96)} ${r(0.055, 0.865)} L${r(0.055, 0.135)} Q${r(0.055, 0.04)} ${r(0.13, 0.045)} Z` : a === "carp" ? u = `M${r(0.075, 0.5)} C${r(0.075, 0.225)} ${r(0.225, 0.055)} ${r(0.44, 0.055)} C${r(0.67, 0.055)} ${r(0.88, 0.29)} ${r(0.975, 0.455)} Q${r(1, 0.5)} ${r(0.975, 0.545)} C${r(0.88, 0.71)} ${r(0.67, 0.945)} ${r(0.44, 0.945)} C${r(0.225, 0.945)} ${r(0.075, 0.775)} ${r(0.075, 0.5)} Z` : a === "sunfish" ? u = `M${r(0.1, 0.055)} C${r(0.43, 0.015)} ${r(0.76, 0.16)} ${r(0.98, 0.395)} L${r(0.65, 0.505)} Q${r(0.76, 0.6)} ${r(0.915, 0.65)} C${r(0.73, 0.865)} ${r(0.45, 0.98)} ${r(0.105, 0.945)} Q${r(0.2, 0.5)} ${r(0.1, 0.055)} Z` : a === "triangle" ? u = `M${r(0.12, 0.06)} L${r(0.965, 0.465)} Q${r(1, 0.5)} ${r(0.965, 0.535)} L${r(0.12, 0.94)} Q${r(0.075, 0.965)} ${r(0.075, 0.91)} L${r(0.075, 0.09)} Q${r(0.075, 0.035)} ${r(0.12, 0.06)} Z` : a === "rounded" ? h = Ct(n, Math.min(t / 2, 38)) : h = Ct(n), c) {
    let g = "";
    const p = a === "shark" || a === "sunfish";
    if (a === "fish" || a === "slim" || p || a === "carp") {
      const x = i + e * (p ? 0.4 : a === "slim" ? 0.84 : 0.67), d = o + t * (a === "slim" ? 0.32 : 0.25);
      g += Pt(
        x,
        d,
        a === "slim" ? 3.2 : 4,
        `data-feature="eye" fill="${S(l.headTextColor)}" stroke="none" opacity=".75"`
      );
    }
    ["triangle", "roundfish"].includes(a) || (g += D(
      `M${r(0.15, 0.3)} C${r(0.12, 0.41)} ${r(0.12, 0.59)} ${r(0.15, 0.7)}`,
      `data-feature="gill" fill="none" stroke="${S(l.headTextColor)}" stroke-width="1.2" stroke-opacity=".27" stroke-linecap="round"`
    )), a === "slim" && (g += D(
      `M${r(0.915, 0.58)} Q${r(0.946, 0.59)} ${r(0.97, 0.55)}`,
      `data-feature="mouth" fill="none" stroke="${S(l.headTextColor)}" stroke-width="1" stroke-opacity=".5" stroke-linecap="round"`
    )), h = D(u, `data-feature="silhouette"${p ? ' data-mouth="notch"' : ""}`) + g;
  }
  return `<g ${f}>${h}</g>`;
}
function be(n, s) {
  const { theme: i } = s, o = n.x1, e = n.y1;
  let t = "";
  if (i.tailStyle === "fork")
    t = D(
      `M${o} ${e - 7} C${o - 18} ${e - 17} ${o - 40} ${e - 34} 15 ${e - 34} Q23 ${e - 13} 35 ${e} Q23 ${e + 13} 15 ${e + 34} C${o - 40} ${e + 34} ${o - 18} ${e + 17} ${o} ${e + 7} Z`
    ), t += D(
      `M${o - 4} ${e - 3} L26 ${e - 26} M${o - 4} ${e + 3} L26 ${e + 26}`,
      'fill="none" opacity=".35"'
    );
  else if (i.tailStyle === "fan") {
    t = D(
      `M${o} ${e - 6} Q45 ${e - 20} 23 ${e - 35} Q5 ${e} 23 ${e + 35} Q45 ${e + 20} ${o} ${e + 6} Z`
    );
    for (const l of [-23, -11, 0, 11, 23])
      t += D(`M${o - 3} ${e} L21 ${e + l}`, 'fill="none" opacity=".3"');
  } else i.tailStyle === "crescent" ? (t = D(
    `M${o} ${e - 6} Q40 ${e - 10} 15 ${e - 38} Q32 ${e} 15 ${e + 38} Q40 ${e + 10} ${o} ${e + 6} Z`
  ), t += D(`M${o - 6} ${e} H37`, 'fill="none" opacity=".3"')) : t = D(`M28 ${e - 18} L${o} ${e} L28 ${e + 18}`, 'fill="none"');
  return `<g data-part="tail" data-style="${i.tailStyle}" fill="${S(i.headBackground)}" stroke="${S(i.spineColor)}" stroke-width="${i.lineWidth}" stroke-linecap="round" stroke-linejoin="round">${t}</g>`;
}
function ke(n, s) {
  const { x1: i, x2: o, y1: e } = n, { theme: t } = s, l = o - i, r = Math.max(4, t.lineWidth * 2.2);
  let a = "";
  if (t.spineStyle === "tapered")
    a = D(
      `M${i} ${e} C${i + l * 0.25} ${e - r} ${o - l * 0.2} ${e - r} ${o} ${e - 2} L${o} ${e + 2} C${o - l * 0.2} ${e + r} ${i + l * 0.25} ${e + r} ${i} ${e} Z`,
      `fill="${S(t.spineColor)}" stroke="none" opacity=".85"`
    ), a += D(
      `M${i + 20} ${e} H${o}`,
      `fill="none" stroke-width="${Math.max(0.6, t.lineWidth * 0.4)}"`
    );
  else if (t.spineStyle === "vertebrae") {
    a = D(`M${i} ${e} H${o}`, `stroke-width="${t.lineWidth}"`);
    const c = Math.min(80, Math.floor(l / 27)), f = l / Math.max(1, c);
    for (let h = 1; h < c; h++) {
      const u = i + f * h, g = Math.min(6, f * 0.22);
      a += D(
        `M${u - g} ${e - r} Q${u} ${e - r - 2} ${u + g} ${e - r} Q${u + g - 2} ${e} ${u + g} ${e + r} Q${u} ${e + r + 2} ${u - g} ${e + r} Q${u - g + 2} ${e} ${u - g} ${e - r} Z`,
        `fill="${S(t.headBackground)}" stroke-width="${t.lineWidth * 0.65}"`
      );
    }
  } else t.spineStyle === "double" ? a = D(
    `M${i} ${e} Q${i} ${e - r} ${i + 10} ${e - r} H${o} M${i} ${e} Q${i} ${e + r} ${i + 10} ${e + r} H${o}`,
    `fill="none" stroke-width="${t.lineWidth * 0.8}"`
  ) : a = `<line x1="${i}" y1="${e}" x2="${o}" y2="${e}" stroke-width="${n.width}"/>`;
  return `<g data-part="spine" data-style="${t.spineStyle}" stroke="${S(t.spineColor)}" stroke-linecap="round" fill="none">${a}</g>`;
}
function Me(n, s) {
  const { x1: i, y1: o, x2: e, y2: t, width: l } = n, { theme: r } = s, a = re(i, o, e, t, 0.5, r.boneStyle);
  let c = "";
  if (r.boneStyle === "curved")
    c = D(
      `M${i} ${o} Q${(i + e) / 2 + 30} ${(o + t) / 2} ${e} ${t}`,
      `fill="none" stroke-width="${l}"`
    );
  else if (r.boneStyle === "tapered") {
    const f = Math.hypot(e - i, t - o), h = Math.max(2.5, l * 1.5), u = -(t - o) / f * h, g = (e - i) / f * h;
    c = D(
      `M${i + u} ${o + g} Q${(i + e) / 2 + u * 0.45} ${(o + t) / 2 + g * 0.45} ${e} ${t} Q${(i + e) / 2 - u * 0.45} ${(o + t) / 2 - g * 0.45} ${i - u} ${o - g} Z`,
      `fill="${S(n.color)}" stroke="none" opacity=".8"`
    );
  } else r.boneStyle === "jointed" ? (c = D(
    `M${i} ${o} L${a.x} ${a.y} L${e} ${t}`,
    `fill="none" stroke-width="${l}"`
  ), c += Pt(
    a.x,
    a.y,
    Math.max(3, l * 1.6),
    `fill="${S(r.background)}" stroke-width="${l * 0.8}"`
  )) : c = `<line x1="${i}" y1="${o}" x2="${e}" y2="${t}" stroke-width="${l}"/>`;
  return r.boneStyle !== "straight" && (c += Pt(
    i,
    o,
    Math.max(3, l * 1.7),
    `fill="${S(r.background)}" stroke-width="${l * 0.8}"`
  )), `<g data-part="bone" data-style="${r.boneStyle}" stroke="${S(n.color)}" stroke-linecap="round" stroke-linejoin="round">${c}</g>`;
}
function Se(n, s) {
  const { x: i, y: o, width: e, height: t } = n, { theme: l } = s;
  let r = "", a = n.fill;
  if (l.categoryStyle === "fin") {
    const f = i + e * 0.5;
    r = n.direction === -1 ? D(
      `M${i + 18} ${o} H${i + e - 18} Q${i + e} ${o} ${i + e} ${o + 14} V${o + t - 24} Q${i + e} ${o + t - 12} ${i + e - 14} ${o + t - 12} H${f + 18} L${f} ${o + t} L${f - 18} ${o + t - 12} H${i + 14} Q${i} ${o + t - 12} ${i} ${o + t - 24} V${o + 14} Q${i} ${o} ${i + 18} ${o} Z`
    ) : D(
      `M${f} ${o} L${f + 18} ${o + 12} H${i + e - 14} Q${i + e} ${o + 12} ${i + e} ${o + 24} V${o + t - 14} Q${i + e} ${o + t} ${i + e - 18} ${o + t} H${i + 18} Q${i} ${o + t} ${i} ${o + t - 14} V${o + 24} Q${i} ${o + 12} ${i + 14} ${o + 12} H${f - 18} Z`
    );
  } else l.categoryStyle === "pill" ? r = Ct(n, Math.min(t / 2, 28)) : l.categoryStyle === "ribbon" ? r = D(
    `M${i} ${o} H${i + e} L${i + e - 12} ${o + t / 2} L${i + e} ${o + t} H${i} L${i + 12} ${o + t / 2} Z`
  ) : r = Ct(n);
  const c = l.categoryStyle === "outline" ? "" : `<g fill="${S(n.stroke)}" fill-opacity=".1" stroke="none">${r}</g>`;
  return `<g data-part="category" data-style="${l.categoryStyle}" fill="${S(a)}" stroke="${S(n.stroke)}" stroke-width="${l.lineWidth * 0.75}" stroke-linejoin="round">${r}${c}</g>`;
}
function Ce(n) {
  const s = n.lines.find((t) => t.kind === "spine"), i = n.lines.filter((t) => t.kind === "bone").map((t) => Me(t, n)).join(""), o = n.lines.filter((t) => t.kind === "cause" || t.kind === "connector").map((t) => {
    const l = `<line x1="${t.x1}" y1="${t.y1}" x2="${t.x2}" y2="${t.y2}" stroke="${S(t.color)}" stroke-width="${t.width}" opacity="${t.opacity}" stroke-linecap="round"/>`, r = t.kind === "cause" && n.theme.causeStyle === "dot" ? Pt(t.x1, t.y1, 2.4, `fill="${S(t.color)}"`) : "";
    return `<g data-part="${t.kind}"${t.kind === "cause" ? ` data-style="${n.theme.causeStyle}"` : ""}>${l}${r}</g>`;
  }).join(""), e = n.boxes.map(
    (t) => t.kind === "head" ? we(t, n) : t.kind === "category" ? Se(t, n) : `<g data-part="cause-card" fill="${S(t.fill)}" stroke="${S(t.stroke)}" stroke-opacity=".4" stroke-width=".8">${Ct(t)}</g>`
  ).join("");
  return `${be(s, n)}${i}${ke(s, n)}${o}${e}`;
}
function ve({ width: n, height: s, theme: i }) {
  const { backgroundPattern: o, patternColor: e } = i;
  if (o === "plain") return "";
  const t = Math.max(24, Math.ceil(Math.max(n, s) / 512)), l = Math.min(t, n) / 2, r = Math.min(t, s) / 2, a = [];
  for (let f = r; f < s; f += t)
    a.push(`M${o === "dots" ? l : 0} ${f}H${n}`);
  if (o === "grid")
    for (let f = l; f < n; f += t) a.push(`M${f} 0V${s}`);
  const c = o === "dots" ? `stroke-width="2.5" stroke-opacity=".2" stroke-linecap="round" stroke-dasharray="0 ${t}"` : 'stroke-width="1" stroke-opacity=".1"';
  return `<path data-background-pattern="${o}" d="${a.join("")}" fill="none" stroke="${S(e)}" ${c}/>`;
}
function Ee(n, s = "ocean", i = {}) {
  const o = xe(n, s, i), { width: e, height: t, theme: l } = o, r = Ce(o), a = o.labels.map(
    (c) => `<text x="${c.x}" y="${c.y}" fill="${S(c.color)}" font-size="${c.size}" font-weight="${c.weight}" text-anchor="${c.anchor}">${c.lines.map((f, h) => `<tspan x="${c.x}" dy="${h === 0 ? 0 : c.size * 1.4}">${S(f)}</tspan>`).join("")}</text>`
  ).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${e}" height="${t}" viewBox="0 0 ${e} ${t}" role="img" aria-label="${S(n.label)}" style="display:block;max-width:100%;height:auto;max-height:100%" font-family="${S(l.fontFamily)}"><title>${S(n.label)} — 鱼骨图</title><rect data-background="true" width="${e}" height="${t}" fill="${S(l.background)}"/>${ve(o)}${r}${a}</svg>`;
}
async function _t(n, s = {}) {
  const { format: i = "png", scale: o = 2, quality: e = 0.92 } = s;
  if (!["png", "jpeg", "webp", "svg"].includes(i))
    throw new Error(`不支持的图片格式：${i}`);
  if (!Number.isFinite(o) || o < 0.1 || o > 4)
    throw new Error("导出倍率必须在 0.1–4 之间");
  if (!Number.isFinite(e) || e < 0 || e > 1)
    throw new Error("图片质量必须在 0–1 之间");
  if (i === "svg" && !s.background)
    return new Blob([n], { type: "image/svg+xml;charset=utf-8" });
  if (typeof document > "u")
    throw new Error("位图导出需要浏览器环境；服务端可使用 renderFishboneSvg");
  const t = new DOMParser().parseFromString(n, "image/svg+xml");
  if (t.querySelector("parsererror")) throw new Error("SVG 格式错误");
  const l = t.documentElement;
  s.background && l.querySelector("[data-background]")?.setAttribute("fill", s.background);
  const r = new XMLSerializer().serializeToString(l);
  if (i === "svg") return new Blob([r], { type: "image/svg+xml;charset=utf-8" });
  const a = Math.ceil(Number(l.getAttribute("width")) * o), c = Math.ceil(Number(l.getAttribute("height")) * o);
  if (!Number.isFinite(a) || !Number.isFinite(c) || a < 1 || c < 1 || a > 16384 || c > 16384 || a * c > 32e6)
    throw new Error("图片尺寸过大，请降低导出倍率或改用 SVG");
  await document.fonts?.ready;
  const f = URL.createObjectURL(new Blob([r], { type: "image/svg+xml;charset=utf-8" }));
  try {
    const h = new Image();
    await new Promise((d, y) => {
      h.onload = () => d(), h.onerror = () => y(new Error("图片渲染失败")), h.src = f;
    });
    const u = document.createElement("canvas");
    u.width = a, u.height = c;
    const g = u.getContext("2d");
    if (!g) throw new Error("浏览器不支持 Canvas 2D");
    (i === "jpeg" || s.background) && (g.fillStyle = s.background ?? "#ffffff", g.fillRect(0, 0, a, c)), g.drawImage(h, 0, 0, a, c);
    const p = `image/${i}`, x = await new Promise(
      (d, y) => u.toBlob(
        (M) => M ? d(M) : y(new Error("图片编码失败")),
        p,
        e
      )
    );
    if (x.type !== p)
      throw new Error(`当前浏览器不支持 ${i.toUpperCase()} 编码，请选择 PNG 或 SVG`);
    return x;
  } finally {
    URL.revokeObjectURL(f);
  }
}
async function se(n, s = {}) {
  if (typeof document > "u") throw new Error("下载需要浏览器环境");
  const i = await _t(n, s), o = URL.createObjectURL(i), e = document.createElement("a"), t = (s.filename ?? "fishbone").replace(/[<>:"/\\|?*\u0000-\u001f]/g, "-").replace(/\.(png|jpe?g|webp|svg)$/i, "") || "fishbone";
  e.href = o, e.download = `${t}.${s.format ?? "png"}`, document.body.append(e), e.click(), e.remove(), setTimeout(() => URL.revokeObjectURL(o), 1e3);
}
const zt = { x: 0, y: 0 };
function ze(n, s) {
  const i = At(null), o = ee({ ...zt, scale: 1 }), e = At(!1);
  function t(f) {
    const { x: h, y: u, scale: g } = o.value;
    f.x === h && f.y === u && f.scale === g || (o.value = f, s({ ...f }));
  }
  function l(f, h, u) {
    const g = Math.min(4, Math.max(0.5, u)), p = g / o.value.scale;
    t({
      x: h.x - (f.x - o.value.x) * p,
      y: h.y - (f.y - o.value.y) * p,
      scale: g
    });
  }
  function r(f) {
    n.value && Number.isFinite(f) && l(zt, zt, f);
  }
  function a() {
    t({ ...zt, scale: 1 });
  }
  function c(f) {
    const h = /* @__PURE__ */ new Map();
    function u(b) {
      const L = f.getBoundingClientRect();
      return {
        x: b.clientX - L.left - L.width / 2,
        y: b.clientY - L.top - L.height / 2
      };
    }
    function g() {
      const [b, L] = h.values();
      return L ? {
        x: (b.x + L.x) / 2,
        y: (b.y + L.y) / 2,
        distance: Math.hypot(b.x - L.x, b.y - L.y)
      } : { ...b, distance: 0 };
    }
    function p(b) {
      if (!(b.button !== 0 || h.size >= 2)) {
        b.preventDefault(), h.set(b.pointerId, u(b)), e.value = !0;
        try {
          f.setPointerCapture(b.pointerId);
        } catch {
        }
      }
    }
    function x(b) {
      h.delete(b) && (e.value = h.size > 0, f.hasPointerCapture?.(b) && f.releasePointerCapture(b));
    }
    function d(b) {
      x(b.pointerId);
    }
    function y(b) {
      f.hasPointerCapture?.(b.pointerId) || d(b);
    }
    function M(b) {
      if (!h.has(b.pointerId)) return;
      if (b.pointerType === "mouse" && !(b.buttons & 1)) return d(b);
      const L = g();
      h.set(b.pointerId, u(b));
      const N = g(), Q = L.distance ? N.distance / L.distance : 1;
      l(L, N, o.value.scale * Q);
    }
    function z(b) {
      if (!b.deltaX && !b.deltaY) return;
      b.preventDefault();
      const L = b.deltaMode === 1 ? 16 : b.deltaMode === 2 ? f.clientHeight : 1;
      if (b.shiftKey || Math.abs(b.deltaX) > Math.abs(b.deltaY))
        t({
          ...o.value,
          x: o.value.x - (b.deltaX || b.deltaY) * L,
          y: o.value.y - (b.shiftKey ? 0 : b.deltaY * L)
        });
      else {
        const N = u(b);
        l(N, N, o.value.scale * 1.15 ** (-b.deltaY * L / 100));
      }
    }
    const v = new AbortController(), H = { signal: v.signal };
    return f.addEventListener("pointerdown", p, H), f.addEventListener("pointermove", M, H), f.addEventListener("pointerup", d, H), f.addEventListener("pointercancel", d, H), f.addEventListener("pointerleave", y, H), f.addEventListener("lostpointercapture", d, H), f.addEventListener("wheel", z, { ...H, passive: !1 }), f.addEventListener("dblclick", a, H), () => {
      v.abort();
      for (const b of h.keys()) x(b);
    };
  }
  return Ft([i, n], ([f, h], u, g) => {
    h || a(), f && h && g(c(f));
  }), { viewport: i, view: o, dragging: e, zoomTo: r, resetView: a };
}
const We = {
  key: 0,
  role: "alert",
  style: { padding: "24px", color: "#b42318" }
}, Le = ["innerHTML"], He = /* @__PURE__ */ oe({
  __name: "FishboneDiagram",
  props: {
    data: {},
    preset: { default: "ocean" },
    theme: { default: () => ({}) },
    interactive: { type: Boolean, default: !0 }
  },
  emits: ["error", "exported", "view-change"],
  setup(n, { expose: s, emit: i }) {
    const o = n, e = i, t = Yt(() => {
      try {
        const x = Ee(o.data, o.preset, o.theme), d = o.theme.background ?? Tt[o.preset].background;
        return { svg: x, background: d === "none" || d === "transparent" ? void 0 : d, error: null };
      } catch (x) {
        return { svg: "", error: x instanceof Error ? x : new Error(String(x)) };
      }
    });
    Ft(
      () => t.value.error,
      (x) => {
        x && e("error", x);
      },
      { immediate: !0 }
    );
    const l = Yt(() => o.interactive && !t.value.error), { viewport: r, view: a, dragging: c, resetView: f, zoomTo: h } = ze(
      l,
      (x) => e("view-change", x)
    );
    function u() {
      if (t.value.error) throw t.value.error;
      return t.value.svg;
    }
    async function g(x) {
      try {
        const d = await _t(u(), x);
        return e("exported", d), d;
      } catch (d) {
        throw e("error", d), d;
      }
    }
    async function p(x) {
      try {
        await se(u(), x);
      } catch (d) {
        throw e("error", d), d;
      }
    }
    return s({ getSvg: u, exportImage: g, download: p, resetView: f, zoomTo: h }), (x, d) => (ut(), gt("div", {
      ref_key: "viewport",
      ref: r,
      class: "fishbone-diagram",
      style: jt([
        { "min-width": "0", "min-height": "0", overflow: "hidden" },
        l.value && bt(r) ? {
          backgroundColor: t.value.background,
          cursor: bt(c) ? "grabbing" : "grab",
          touchAction: "none",
          userSelect: "none"
        } : void 0
      ])
    }, [
      t.value.error ? (ut(), gt("div", We, ne(t.value.error.message), 1)) : (ut(), gt("div", {
        key: 1,
        class: "fishbone-canvas",
        style: jt([{ display: "flex", "align-items": "center", "justify-content": "center", width: "100%", height: "100%", "transform-origin": "center center" }, {
          transform: l.value ? `translate(${bt(a).x}px, ${bt(a).y}px) scale(${bt(a).scale})` : void 0
        }]),
        innerHTML: t.value.svg
      }, null, 12, Le))
    ], 4));
  }
}), Ae = /([A-Za-z0-9_]+(?:[./-][A-Za-z0-9_]+)*|.)([)）\]】〕〉》」』｝”’，。、；：！？!?,.;:]*)/gsu;
function lt(n, s, i) {
  return n.split(/\r\n?|\n/).flatMap((o) => {
    const e = [];
    let t = "";
    const l = (r) => {
      t && it(t + r, i) > s && (e.push(t), t = ""), t += r;
    };
    for (const r of o.matchAll(Ae)) {
      const a = r[0];
      if (it(a, i) <= s) {
        l(a);
        continue;
      }
      const c = Array.from(r[1]), f = c.pop() + r[2];
      for (const h of c) l(h);
      if (it(f, i) <= s) l(f);
      else for (const h of f) l(h);
    }
    return e.push(t), e;
  });
}
const xt = (n) => `${n.x} ${n.y}`, Vt = (n, s, i) => n > Math.min(s, i) + 0.01 && n < Math.max(s, i) - 0.01;
function Fe(n, s) {
  const { edges: i, nodes: o, regions: e, options: t } = n, l = i.map(({ points: h }) => ({
    data: h.map((u, g) => `${g ? "L" : "M"}${xt(u)}`).join(" "),
    masks: []
  }));
  if (t.edgeCrossing === "plain") return l;
  const r = [
    ...o,
    ...e.map((h) => {
      const { x: u, y: g, width: p } = h.lane ?? h;
      return { x: u, y: g, width: p, height: h.headerHeight };
    }),
    ...i.flatMap(({ label: h }) => h ? [h] : []),
    ...s
  ], a = [], c = [];
  return i.map(({ points: h }, u) => {
    const g = [];
    for (let p = 1; p < h.length; p++) {
      const x = h[p - 1], d = h[p], y = { owner: u, a: x, b: d, horizontal: x.y === d.y, hits: [] };
      if (g.push(y), y.horizontal ? x.x === d.x : x.x !== d.x) continue;
      for (const z of y.horizontal ? c : a) {
        if (z.owner === u) continue;
        const v = y.horizontal ? y : z, H = y.horizontal ? z : y;
        if (!Vt(H.a.x, v.a.x, v.b.x) || !Vt(v.a.y, H.a.y, H.b.y)) continue;
        const b = y.horizontal ? Math.abs(H.a.x - x.x) : Math.abs(v.a.y - x.y);
        y.hits.push({ distance: b, under: z });
      }
      (y.horizontal ? a : c).push(y);
    }
    return g;
  }).forEach((h, u) => {
    if (!h.some((p) => p.hits.length)) return;
    const g = [`M${xt(h[0].a)}`];
    for (const p of h)
      je(g, p, l, n, r), g.push(`L${xt(p.b)}`);
    l[u].data = g.join(" ");
  }), l;
}
function je(n, s, i, o, e) {
  const { a: t, b: l, horizontal: r, owner: a, hits: c } = s;
  if (!c.length) return;
  const f = o.edges[a].style.lineWidth, h = Math.sign(l.x - t.x), u = Math.sign(l.y - t.y), g = Math.hypot(l.x - t.x, l.y - t.y), p = (y) => ({ x: t.x + h * y, y: t.y + u * y }), x = c.reduce(
    (y, M) => Math.max(y, o.edges[M.under.owner].style.lineWidth + 2),
    Math.max(6, f + 2)
  ), d = [];
  for (const y of c.sort((M, z) => M.distance - z.distance)) {
    const M = d.at(-1);
    M && y.distance - M.at(-1).distance < x * 2 + 2 ? M.push(y) : d.push([y]);
  }
  for (const y of d) {
    const M = y[0].distance, z = y.at(-1).distance, v = Math.min(x, M - 1, g - z - 1), H = f / 2 + 1.5;
    if (y.some(({ under: Q }) => v < H + o.edges[Q.owner].style.lineWidth / 2))
      continue;
    const b = p(M - v), L = p(z + v), N = (z - M) / 2 + v;
    for (const Q of [1, 0]) {
      const E = Q ? -1 : 1, _ = b.x - u * E * v, G = b.y + h * E * v, V = Math.min(b.x, L.x, _) - H, I = Math.max(b.x, L.x, _) + H, W = Math.min(b.y, L.y, G) - H, $ = Math.max(b.y, L.y, G) + H;
      if (e.some(
        (k) => k.x < I && k.x + k.width > V && k.y < $ && k.y + k.height > W
      ))
        continue;
      const w = `A${N} ${v} ${r ? 0 : 90} 0 ${Q} ${xt(L)}`;
      n.push(`L${xt(b)} ${w}`);
      for (const k of new Set(y.map((C) => C.under.owner)))
        i[k].masks.push({ data: `M${xt(b)} ${w}`, width: f + 3 });
      break;
    }
  }
}
const qt = { width: 24, height: 24 }, Te = {
  activity: void 0,
  decision: { width: 32, height: 44 },
  start: qt,
  end: qt
}, It = 10, Dt = {
  activity: ["#ffe8d0", "#fff3e6", "#fffefe"],
  decision: ["#97d077", "#b9e0a3", "#dff1d4"]
}, ht = {
  fill: Dt.activity[1],
  stroke: "#808080",
  textColor: "#333333",
  fontFamily: "Microsoft YaHei, PingFang SC, Noto Sans CJK SC, Arial, sans-serif",
  fontSize: 14,
  fontWeight: 400,
  lineWidth: 1,
  radius: 3
}, Wt = { ...ht, textColor: "#555555" }, Pe = {
  background: "#ffffff",
  fontFamily: ht.fontFamily,
  fontSize: ht.fontSize,
  activity: ht,
  decision: { ...Wt, fill: Dt.decision[1], stroke: "#7f9a70" },
  start: { ...Wt, fill: "#4d4d4d", stroke: "#4d4d4d" },
  end: { ...Wt, fill: "#67ab9f", stroke: "#b3b3b3", lineWidth: 1.5 },
  region: {
    fill: "#ffe8d0",
    stroke: ht.stroke,
    titleColor: ht.textColor,
    textColor: Wt.textColor
  },
  edge: {
    stroke: "#262626",
    textColor: ht.textColor,
    lineWidth: 1,
    dashed: !1,
    arrow: !0
  }
};
function Ie(n, s) {
  const i = s.replace(/[^A-Za-z0-9_-]/g, "") || "uis-flow", o = Object.entries(Dt).map(
    ([t, [l, r, a]]) => `<linearGradient id="${i}-${t}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${l}"/><stop offset="0.5" stop-color="${r}"/><stop offset="1" stop-color="${a}"/></linearGradient>`
  ).join(""), e = `<filter id="${i}-shadow" x="-10%" y="-10%" width="125%" height="135%" color-interpolation-filters="sRGB"><feDropShadow dx="2" dy="2" stdDeviation="0.25" flood-color="#000000" flood-opacity="0.18"/></filter>`;
  return {
    defs: `<defs>${o}${e}</defs>`,
    shadow: ` filter="url(#${i}-shadow)"`,
    fill(t, l, r) {
      return r !== void 0 || n[t]?.fill !== void 0 ? l : `url(#${i}-${t})`;
    }
  };
}
const Rt = "yunlong", Mt = (n, s, i, o) => ({
  fill: n,
  stroke: s,
  textColor: i,
  fontFamily: o,
  fontSize: 15,
  fontWeight: 500,
  lineWidth: 1.5,
  radius: 10
}), Kt = {
  ocean: ["#f0f9f7", "#a3d5cb", "#246f65", "#fff7e6", "#e3bd72", "#886225", "#f1f5fa", "#94a3b8"],
  classic: ["#ffffff", "#a1a1aa", "#3f3f46", "#f4f4f5", "#71717a", "#3f3f46", "#fafafa", "#71717a"],
  forest: ["#f1f7ed", "#a6c292", "#49683d", "#faf6df", "#c4b174", "#756435", "#f5f9f0", "#89a38a"],
  sunset: ["#fff1e9", "#e9b7a0", "#99634e", "#fff5d9", "#e8c581", "#9c7937", "#fff8f3", "#b99c94"],
  midnight: ["#263d46", "#54857e", "#d7f7ed", "#4a402c", "#ae9667", "#ffe9b1", "#202c3a", "#94a3b8"]
}, Re = Object.fromEntries(
  Object.keys(Kt).map((n) => {
    const s = Tt[n], i = Kt[n], o = n === "midnight";
    return [
      n,
      {
        background: s.background,
        fontFamily: s.fontFamily,
        fontSize: 15,
        activity: Mt(i[0], i[1], i[2], s.fontFamily),
        decision: Mt(i[3], i[4], i[5], s.fontFamily),
        start: Mt(
          o ? "#1c6f61" : "#148b78",
          o ? "#6cc9ad" : "#148b78",
          "#ffffff",
          s.fontFamily
        ),
        end: Mt(
          o ? "#38485c" : "#edf1f6",
          o ? "#8393a8" : "#b9c6d5",
          o ? "#dfe7f0" : "#526477",
          s.fontFamily
        ),
        region: {
          fill: i[6],
          stroke: o ? "#42546b" : "#dfe8ed",
          titleColor: s.textColor,
          textColor: i[7]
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
), yt = {
  ...Mt("#ffffff", "#2d3142", "#2d3142", '"Microsoft YaHei", sans-serif'),
  fontSize: 14,
  lineWidth: 1.2,
  radius: 6
}, Qe = {
  background: "#ffffff",
  fontFamily: yt.fontFamily,
  fontSize: yt.fontSize,
  activity: yt,
  decision: { ...yt, fill: "#f0f2f5" },
  start: { ...yt, fill: "#2d3142", textColor: "#ffffff" },
  end: { ...yt, stroke: "#4f5d75" },
  region: {
    fill: "#f0f2f5",
    stroke: "#8a94a6",
    titleColor: "#2d3142",
    textColor: "#4f5d75"
  },
  edge: {
    stroke: "#4f5d75",
    textColor: "#4f5d75",
    lineWidth: 1.2,
    dashed: !1,
    arrow: !0
  }
}, Be = {
  yunlong: Pe,
  mono: Qe,
  ...Re
};
function Ht(n, s) {
  if (!n || typeof n != "object" || Array.isArray(n)) throw new Error("样式必须为对象");
  const i = s === "shape" ? ["fill", "stroke", "textColor", "fontFamily"] : s === "region" ? ["fill", "stroke", "titleColor", "textColor"] : ["stroke", "textColor"], o = s === "shape" ? { fontSize: [10, 32], fontWeight: [100, 900], lineWidth: [0.5, 8], radius: [0, 40] } : s === "edge" ? { lineWidth: [0.5, 8] } : {};
  for (const [e, t] of Object.entries(n))
    if (t !== void 0)
      if (i.includes(e)) {
        if (typeof t != "string" || !t.trim() || t.length > 200)
          throw new Error(`${e} 必须是长度不超过 200 的非空字符串`);
      } else if (e in o) {
        const [l, r] = o[e];
        if (typeof t != "number" || !Number.isFinite(t) || t < l || t > r)
          throw new Error(`${e} 必须在 ${l}–${r} 之间`);
      } else if (s === "edge" && ["dashed", "arrow"].includes(e)) {
        if (typeof t != "boolean") throw new Error(`${e} 必须为布尔值`);
      } else throw new Error(`未知样式字段：${e}`);
}
function Ne(n = Rt, s = {}) {
  const i = Be[n];
  if (!i) throw new Error(`未知流程图主题：${n}`);
  if (!s || typeof s != "object" || Array.isArray(s))
    throw new Error("theme 必须为对象");
  const o = Ye(i);
  for (const [e, t] of Object.entries(s))
    if (t !== void 0)
      if (["activity", "decision", "start", "end", "region", "edge"].includes(e))
        Ht(t, e === "region" ? "region" : e === "edge" ? "edge" : "shape"), Object.assign(o[e], Zt(t));
      else if (e === "background" || e === "fontFamily") {
        if (typeof t != "string" || !t.trim() || t.length > 200)
          throw new Error(`${e} 必须为非空字符串`);
        o[e] = t;
      } else if (e === "fontSize") {
        if (typeof t != "number" || !Number.isFinite(t) || t < 10 || t > 32)
          throw new Error("fontSize 必须在 10–32 之间");
        o.fontSize = t;
      } else throw new Error(`未知主题字段：${e}`);
  for (const e of ["activity", "decision", "start", "end"])
    o[e].fontFamily = s[e]?.fontFamily ?? o.fontFamily, o[e].fontSize = s[e]?.fontSize ?? o.fontSize;
  return o;
}
function Zt(n) {
  return Object.fromEntries(Object.entries(n).filter(([, s]) => s !== void 0));
}
function Gt(n, s) {
  return s ? { ...n, ...Zt(s) } : { ...n };
}
function Ye(n) {
  return JSON.parse(JSON.stringify(n));
}
const Ge = {
  showTitle: !1,
  maxNodesPerColumn: 5,
  nodeWidth: 220,
  maxNodeWidth: 360,
  maxNodeHeight: 320,
  columnGap: 64,
  rowGap: 54,
  regionGap: 56,
  regionHeaderAlign: "left",
  padding: 40,
  optimizeAlignment: !0,
  balanceRegions: !0,
  terminalPlacement: "aligned",
  edgeCrossing: "bridge"
};
function Oe(n = {}) {
  if (!n || typeof n != "object" || Array.isArray(n))
    throw new Error("布局参数必须为对象");
  const s = { ...Ge, ...Zt(n) }, i = {
    maxNodesPerColumn: [1, 20],
    nodeWidth: [160, 360],
    maxNodeWidth: [120, 600],
    maxNodeHeight: [64, 600],
    columnGap: [48, 200],
    rowGap: [48, 200],
    regionGap: [48, 200],
    padding: [32, 120]
  };
  for (const [o, e] of Object.entries(s))
    if (o in i) {
      const [t, l] = i[o];
      if (typeof e != "number" || !Number.isFinite(e) || e < t || e > l || !Number.isInteger(e))
        throw new Error(`${o} 必须是 ${t}–${l} 的整数`);
    } else if (["showTitle", "optimizeAlignment", "balanceRegions"].includes(o)) {
      if (typeof e != "boolean") throw new Error(`${o} 必须为布尔值`);
    } else if (o === "regionHeaderAlign") {
      if (e !== "left" && e !== "center" && e !== "right")
        throw new Error("regionHeaderAlign 必须为 left / center / right");
    } else if (o === "edgeCrossing") {
      if (e !== "bridge" && e !== "plain")
        throw new Error("edgeCrossing 必须为 bridge / plain");
    } else if (o === "terminalPlacement") {
      if (!["aligned", "left", "auto"].includes(String(e)))
        throw new Error("terminalPlacement 必须为 aligned / left / auto");
    } else throw new Error(`未知布局参数：${o}`);
  return s;
}
const Nt = { nodes: 200, edges: 400, regions: 30, labelLength: 120 }, _e = ["auto", "top", "right", "bottom", "left"];
function Lt(n, s) {
  if (!n || typeof n != "object" || Array.isArray(n))
    throw new Error(`${s} 必须为对象`);
}
function kt(n, s, i = !1) {
  if (!(n === void 0 && i) && (typeof n != "string" || !n.trim() || Array.from(n).length > 120))
    throw new Error(`${s} 必须是 1–120 字符的非空字符串`);
}
function mt(n, s) {
  if (typeof n != "string" || !n.trim() || n.length > 100)
    throw new Error(`${s} 必须是 1–100 字符的 ID`);
}
function De(n) {
  if (Lt(n, "data"), n.version !== 1) throw new Error("流程图 data.version 必须为 1");
  if (kt(n.title, "title", !0), !Array.isArray(n.nodes) || n.nodes.length > Nt.nodes)
    throw new Error("nodes 必须是数组，最多 200 个节点");
  if (!Array.isArray(n.edges) || n.edges.length > Nt.edges)
    throw new Error("edges 必须是数组，最多 400 条连线");
  if (n.regions !== void 0 && (!Array.isArray(n.regions) || n.regions.length > Nt.regions))
    throw new Error("regions 必须是数组，最多 30 个区域");
  const s = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), e = /* @__PURE__ */ new Set();
  for (const t of n.regions ?? []) {
    if (Lt(t, "region"), mt(t.id, "region.id"), kt(t.label, "region.label"), kt(t.description, "region.description", !0), s.has(t.id)) throw new Error(`区域 ID 重复：${t.id}`);
    s.add(t.id), t.style !== void 0 && Ht(t.style, "region");
  }
  for (const t of n.nodes) {
    if (Lt(t, "node"), mt(t.id, "node.id"), kt(t.label, "node.label"), i.has(t.id)) throw new Error(`节点 ID 重复：${t.id}`);
    if (i.add(t.id), !["start", "end", "activity", "decision"].includes(String(t.type)))
      throw new Error(`节点 ${t.id} 的 type 无效`);
    if (t.regionId !== void 0 && (mt(t.regionId, "node.regionId"), !s.has(t.regionId)))
      throw new Error(`节点 ${t.id} 引用了不存在的区域 ${t.regionId}`);
    if (t.type === "start" || t.type === "end") {
      if (e.has(t.type)) throw new Error(`最多支持一个 ${t.type} 节点`);
      if (e.add(t.type), t.regionId !== void 0) throw new Error("开始/结束是全局节点，不设置 regionId");
    }
    if (t.shape !== void 0 && (t.type !== "activity" || !["rectangle", "ellipse"].includes(String(t.shape))))
      throw new Error("shape 仅用于 activity，支持 rectangle / ellipse");
    if (t.order !== void 0 && (typeof t.order != "number" || !Number.isFinite(t.order)))
      throw new Error("node.order 必须是有限数值");
    t.style !== void 0 && Ht(t.style, "shape");
  }
  for (const t of n.edges) {
    if (Lt(t, "edge"), mt(t.source, "edge.source"), mt(t.target, "edge.target"), kt(t.label, "edge.label", !0), !i.has(t.source) || !i.has(t.target))
      throw new Error(`连线 ${t.source} → ${t.target} 引用了不存在的节点`);
    if (t.id !== void 0) {
      if (mt(t.id, "edge.id"), o.has(t.id)) throw new Error(`连线 ID 重复：${t.id}`);
      o.add(t.id);
    }
    for (const l of ["sourcePort", "targetPort"])
      if (t[l] !== void 0 && !_e.includes(String(t[l])))
        throw new Error(`${l} 必须是 auto / top / right / bottom / left`);
    if (t.source === t.target && t.sourcePort && t.sourcePort !== "auto" && t.sourcePort === t.targetPort)
      throw new Error("自环连接需使用不同端口，或使用自动端口");
    t.style !== void 0 && Ht(t.style, "edge");
  }
}
const ot = 12;
function Ze(n, s) {
  return n.x > s.x - ot && n.x < s.x + s.width + ot && n.y > s.y - ot && n.y < s.y + s.height + ot;
}
function Ot(n, s, i, o = 0) {
  const e = i.x - o, t = i.x + i.width + o, l = i.y - o, r = i.y + i.height + o;
  return n.x === s.x ? n.x > e && n.x < t && Math.max(n.y, s.y) > l && Math.min(n.y, s.y) < r : n.y === s.y ? n.y > l && n.y < r && Math.max(n.x, s.x) > e && Math.min(n.x, s.x) < t : !0;
}
function Xe(n, s) {
  return n.x < s.x + s.width && n.x + n.width > s.x && n.y < s.y + s.height && n.y + n.height > s.y;
}
function Jt(n, s) {
  const i = n.x + n.width / 2, o = n.y + n.height / 2;
  function e(l, r = 0) {
    return s === "left" ? { x: l.x - r, y: o } : s === "right" ? { x: l.x + l.width + r, y: o } : s === "top" ? { x: i, y: l.y - r } : { x: i, y: l.y + l.height + r };
  }
  const t = e(n);
  return { point: n.symbol ? e(n.symbol) : t, boundary: t, stem: e(n, 18) };
}
function Ue(n, s, i) {
  const o = /* @__PURE__ */ new Set([s]);
  for (const e of o)
    for (const t of n.get(e) ?? []) {
      if (t === i) return !0;
      o.add(t);
    }
  return !1;
}
function Ve(n, s, i, o) {
  let e, t;
  n.node.id === s.node.id ? (e = "right", t = "bottom") : n.node.type === "start" || s.node.type === "end" ? (e = "bottom", t = "top") : n.x + n.width / 2 === s.x + s.width / 2 ? n.y > s.y && Ue(o, i.target, i.source) ? e = t = i.sourcePort === "left" || i.targetPort === "left" ? "left" : "right" : (e = n.y < s.y ? "bottom" : "top", t = n.y < s.y ? "top" : "bottom") : (e = n.x < s.x ? "right" : "left", t = n.x < s.x ? "left" : "right");
  const l = i.sourcePort && i.sourcePort !== "auto", r = i.targetPort && i.targetPort !== "auto";
  return l && (e = i.sourcePort), r && (t = i.targetPort), n.node.id === s.node.id && e === t && (r ? l || (e = t === "right" ? "bottom" : "right") : t = e === "right" ? "bottom" : "right"), [e, t];
}
class qe {
  values = [];
  push(s) {
    const i = this.values;
    i.push(s);
    let o = i.length - 1;
    for (; o > 0; ) {
      const e = o - 1 >> 1;
      if (i[e].score <= s.score) break;
      i[o] = i[e], o = e;
    }
    i[o] = s;
  }
  pop() {
    const s = this.values, i = s[0], o = s.pop();
    if (!i || !o || !s.length) return i;
    let e = 0;
    for (; e * 2 + 1 < s.length; ) {
      let t = e * 2 + 1;
      if (t + 1 < s.length && s[t + 1].score < s[t].score && t++, s[t].score >= o.score) break;
      s[e] = s[t], e = t;
    }
    return s[e] = o, i;
  }
}
function Ke(n) {
  const s = [];
  for (const i of n) {
    const o = s.at(-1), e = s.at(-2);
    o && o.x === i.x && o.y === i.y || (e && o && (e.x === o.x && o.x === i.x || e.y === o.y && o.y === i.y) && s.pop(), s.push(i));
  }
  return s;
}
function Je(n, s, i, o, e, t) {
  return te(n, s, i, o, e, t, !0) ?? te(n, s, i, o, e, t, !1);
}
function te(n, s, i, o, e, t, l) {
  const r = new Map(n.map(($) => [$.node.id, $])), a = s.map(($) => $.lane ?? $), c = a.map(({ x: $, y: w, width: k }, C) => ({
    x: $,
    y: w,
    width: k,
    height: s[C].headerHeight
  })), f = c.map(({ x: $, y: w, width: k, height: C }, P) => {
    const F = P ? ot + 14 : 0, T = P + 1 < c.length ? ot + 14 : 0;
    return { x: $ + F, y: w, width: k - F - T, height: C - 4 };
  }), h = [...n, ...f], u = /* @__PURE__ */ new Map();
  if (l)
    for (const { source: $, target: w } of i) {
      const k = u.get($) ?? [];
      k.push(w), u.set($, k);
    }
  const g = i.map(($) => {
    const w = r.get($.source), k = r.get($.target), [C, P] = Ve(w, k, $, u);
    return { edge: $, from: Jt(w, C), to: Jt(k, P) };
  }), p = /* @__PURE__ */ new Set([12, o - 12]), x = /* @__PURE__ */ new Set([12, e - 12]);
  for (const { x: $ } of a.slice(1))
    p.add($ - ot), p.add($ + ot);
  for (const $ of h)
    p.add($.x - 18), p.add($.x + $.width + 18), p.add($.x + $.width / 2), x.add($.y - 18), x.add($.y + $.height + 18), x.add($.y + $.height / 2);
  for (const { from: $, to: w } of g)
    for (const k of [$.stem, w.stem])
      p.add(k.x), x.add(k.y);
  const d = [...p].sort(($, w) => $ - w), y = [...x].sort(($, w) => $ - w), M = new Map(d.map(($, w) => [$, w])), z = new Map(y.map(($, w) => [$, w])), v = d.length, H = y.length, b = v * H, L = new Uint8Array(b);
  for (let $ = 0; $ < H; $++)
    for (let w = 0; w < v; w++) {
      const k = { x: d[w], y: y[$] };
      h.some((C) => Ze(k, C)) && (L[$ * v + w] = 1);
    }
  const N = /* @__PURE__ */ new Map(), Q = /* @__PURE__ */ new Map(), E = new Uint8Array(b);
  function _($, w) {
    const k = $.y === w.y, C = k ? $.y : $.x, P = k ? Math.min($.x, w.x) : Math.min($.y, w.y), F = k ? Math.max($.x, w.x) : Math.max($.y, w.y);
    let T = 0;
    for (const R of a) {
      const U = k ? R.y : R.x, O = U + (k ? R.height : R.width), A = Math.min(Math.abs(C - U), Math.abs(C - O)), Z = k ? R.x : R.y, X = Z + (k ? R.width : R.height), q = Math.min(F, X) - Math.max(P, Z);
      if (q <= 0) continue;
      const et = R.y + s[0].headerHeight;
      if (k && C > R.y - ot && C < et + 8 || !k && P < et && A < ot || !k && A < 8) return 1 / 0;
      l && A < ot && (T = Math.max(T, q * (1 - A / ot)));
    }
    return T;
  }
  const G = ($) => ({
    x: d[$ % v],
    y: y[Math.floor($ / v)]
  });
  function V($) {
    if (N.has($)) return N.get($);
    const w = $ % v, k = Math.floor($ / v), C = G($), P = [
      [w - 1, k, 1],
      [w + 1, k, 1],
      [w, k - 1, 2],
      [w, k + 1, 2]
    ], F = [];
    for (const [T, R, U] of P) {
      if (T < 0 || R < 0 || T >= v || R >= H) continue;
      const O = R * v + T, A = G(O);
      L[O] || h.some((Z) => Ot(C, A, Z, ot)) || F.push({
        index: O,
        direction: U,
        border: _(C, A),
        distance: Math.abs(C.x - A.x) + Math.abs(C.y - A.y),
        key: `${Math.min($, O)}:${Math.max($, O)}`
      });
    }
    return N.set($, F), F;
  }
  const I = [];
  for (const { edge: $, from: w, to: k } of g) {
    const C = z.get(w.stem.y) * v + M.get(w.stem.x), P = z.get(k.stem.y) * v + M.get(k.stem.x), F = new Float64Array(b * 3).fill(1 / 0), T = new Int32Array(b * 3).fill(-1), R = new qe(), U = C * 3;
    F[U] = 0, R.push({ state: U, score: 0 });
    let O = -1;
    for (; ; ) {
      const B = R.pop();
      if (!B) break;
      const J = Math.floor(B.state / 3), K = B.state % 3, rt = G(J), dt = Math.abs(rt.x - k.stem.x) + Math.abs(rt.y - k.stem.y);
      if (!(B.score > F[B.state] + dt + 1e-3)) {
        if (J === P) {
          O = B.state;
          break;
        }
        for (const nt of V(J)) {
          const ft = nt.index * 3 + nt.direction, wt = F[B.state] + nt.distance + (K && K !== nt.direction ? 22 : 0) + (K === nt.direction && E[J] & 3 - K ? 60 : 0) + nt.border + (Q.get(nt.key) ?? 0) * (nt.distance * 0.7 + 14);
          if (wt < F[ft]) {
            F[ft] = wt, T[ft] = B.state;
            const m = G(nt.index);
            R.push({
              state: ft,
              score: wt + Math.abs(m.x - k.stem.x) + Math.abs(m.y - k.stem.y)
            });
          }
        }
      }
    }
    if (O < 0 && l) return;
    if (O < 0)
      throw new Error(
        `无法为 ${$.source} → ${$.target} 找到避障路径，请增大节点/区域间距或调整连接端口`
      );
    const A = [];
    let Z = O, X = 0;
    for (; Z >= 0; ) {
      const B = Math.floor(Z / 3), J = Z % 3;
      l && J === X && (E[B] = E[B] | J), X = J, A.push(G(B));
      const K = T[Z];
      if (K >= 0) {
        const rt = Math.floor(K / 3), dt = `${Math.min(B, rt)}:${Math.max(B, rt)}`;
        Q.set(dt, (Q.get(dt) ?? 0) + 1);
      }
      Z = K;
    }
    A.reverse();
    const q = Ke([w.boundary, ...A, k.boundary]), et = Gt(t.edge, $.style);
    I.push({ edge: $, points: q, style: et });
  }
  const W = [...n, ...c];
  for (const $ of I) {
    const { edge: w } = $;
    if (!w.label) continue;
    const k = lt(w.label, 120, 12), C = to($, k, I, W, o, e, l);
    if (!C) {
      if (l) return;
      throw new Error(
        `连线 ${w.source} → ${w.target} 标注空间不足，请缩短标注或增大布局间距`
      );
    }
    $.label = { ...C, lines: k }, W.push(C);
  }
  return I.forEach(({ points: $ }, w) => {
    const { from: k, to: C } = g[w];
    $[0] = k.point, $[$.length - 1] = C.point;
  }), I;
}
function to(n, s, i, o, e, t, l) {
  const r = Math.max(...s.map((u) => it(u, 12))) + 16, a = s.length * 17 + 8, c = n.points.slice(1).map((u, g) => {
    const p = n.points[g];
    return { a: p, b: u, length: Math.abs(p.x - u.x) + Math.abs(p.y - u.y) };
  }).sort((u, g) => g.length - u.length);
  function f(u, g, p, x) {
    const d = {
      x: u.x + (g.x - u.x) * p - r / 2,
      y: u.y + (g.y - u.y) * p - a / 2 + x,
      width: r,
      height: a
    };
    if (d.x >= 4 && d.y >= 4 && d.x + d.width <= e - 4 && d.y + d.height <= t - 4 && !o.some((y) => Xe(d, y)))
      return d;
  }
  function h(u, g) {
    for (const p of i) {
      const { points: x, style: d } = p, y = x.at(-1);
      if (d.arrow && Ot(y, y, u, 10)) return !1;
      for (let M = 1; M < x.length; M++) {
        const z = x[M - 1], v = x[M];
        if (!(p === n && z === g) && Ot(z, v, u, 5))
          return !1;
      }
    }
    return !0;
  }
  if (l) {
    const u = c.slice(0, 6);
    for (const { a: g, b: p } of u)
      for (const x of [0.5, 0.3, 0.7, 0.15, 0.85]) {
        const d = f(g, p, x, 0);
        if (d && h(d, g)) return d;
      }
    if (s.length === 1) {
      for (const { a: g, b: p } of u)
        if (g.y === p.y)
          for (const x of [-a / 2 - 6, a / 2 + 6]) {
            const d = f(g, p, 0.5, x);
            if (d && h(d, g)) return d;
          }
    }
  }
  for (const { a: u, b: g } of c)
    for (const p of [0.5, 0.3, 0.7])
      for (const x of [0, -a - 6, a + 6]) {
        const d = f(u, g, p, x);
        if (d) return d;
      }
}
function eo(n, s, i, o, e) {
  const t = e === "yunlong" ? Te[n.type] : void 0, l = n.type === "start" || n.type === "end", r = n.type === "decision", a = n.shape === "ellipse", c = t || r ? 2 : a ? 1.6 : 1, f = t ? It * 2 : l ? 22 : r || a ? 28 : 32, h = t?.height ?? (l ? 44 : r ? 90 : a ? 72 : 64), u = t ? (i - t.width) / 2 - It * 2 : i * (r ? 0.47 : a ? 0.68 : 0.8);
  let g = s.fontSize, p = lt(n.label, u, g);
  const x = () => Math.ceil(Math.max(h, p.length * g * 1.45 * c + f));
  for (; g > 10 && (x() > o || t && p.some((M) => it(M, g) > u)); )
    g = Math.max(10, g - 1), p = lt(n.label, u, g);
  const d = Math.max(1, Math.floor((o - f) / (g * 1.45 * c)));
  if (p.length > d) {
    p = p.slice(0, d);
    let M = p.at(-1);
    for (; M && it(M + "…", g) > u; )
      M = Array.from(M).slice(0, -1).join("");
    p[p.length - 1] = M + "…";
  }
  const y = Math.min(o, x());
  return { symbol: t, lines: p, height: y, style: { ...s, fontSize: g } };
}
function ae(n, s) {
  if (n !== "yunlong")
    return { titleSize: 16, titleStep: 23, descriptionSize: 12, descriptionStep: 18 };
  const i = Math.max(10, s - 2);
  return {
    titleSize: s,
    titleStep: Math.ceil(s * 1.45),
    descriptionSize: i,
    descriptionStep: Math.ceil(i * 1.45)
  };
}
function oo(n, s) {
  const i = new Set(n.map((a) => a.id)), o = new Map(n.map((a) => [a.id, 0])), e = s.filter(
    (a) => a.source !== a.target && i.has(a.source) && i.has(a.target)
  );
  for (const a of e) o.set(a.target, o.get(a.target) + 1);
  const t = (a, c) => (a.order ?? n.indexOf(a)) - (c.order ?? n.indexOf(c)), l = n.filter((a) => o.get(a.id) === 0).sort(t), r = [];
  for (; l.length; ) {
    const a = l.shift();
    r.push(a);
    for (const c of e.filter((f) => f.source === a.id))
      o.set(c.target, o.get(c.target) - 1), o.get(c.target) === 0 && (l.push(n.find((f) => f.id === c.target)), l.sort(t));
  }
  return [...r, ...n.filter((a) => !r.includes(a)).sort(t)];
}
function no(n, s, i) {
  const o = new Map(n.flat().map((a) => [a.node.id, a])), e = new Map(n.flat().map((a) => [a, []]));
  for (const a of s) {
    const c = o.get(a.source), f = o.get(a.target);
    !c || !f || c.column === f.column || (e.get(c).push(f), e.get(f).push(c));
  }
  const t = n.filter((a) => a.length && a.length < i).map((a) => [...a].sort((c, f) => c.initialRow - f.initialRow));
  function l(a, c) {
    let f = Math.abs(c - a.initialRow) / (i * i);
    for (const h of e.get(a)) {
      const u = Math.abs(c - h.row);
      f += Math.abs(a.column - h.column) === 1 && u ? i + u : u;
    }
    return f;
  }
  function r(a) {
    const c = i - a.length;
    let f = Array(c + 1).fill(0);
    const h = a.map((p, x) => {
      let d = 0;
      const y = [], M = [];
      for (let z = 0; z <= c; z++) {
        const v = f[z] + l(p, x + z);
        (!z || v < y[z - 1]) && (d = z), M.push(d), y.push(d === z ? v : y[z - 1]);
      }
      return f = y, M;
    });
    let u = c, g = !1;
    for (let p = a.length - 1; p >= 0; p--) {
      u = h[p][u];
      const x = a[p];
      x.row !== p + u && (g = !0, x.row = p + u);
    }
    return g;
  }
  for (let a = 0; a < 4; a++) {
    let c = !1;
    for (const f of a % 2 ? [...t].reverse() : t)
      r(f) && (c = !0);
    if (!c) break;
  }
}
function le(n, s = Rt, i = {}, o = {}) {
  De(n);
  const e = Ne(s, i), t = Oe(o), l = n.edges.filter((m) => m.label).map((m) => {
    const j = lt(m.label, 120, 12);
    return {
      edge: m,
      height: j.length * 17.4 + 8,
      width: Math.max(...j.map((Y) => it(Y, 12))) + 16
    };
  }), r = Math.max(0, ...l.map((m) => m.height)), a = Math.max(0, ...l.map((m) => m.width)), c = {
    ...t,
    nodeWidth: Math.min(t.nodeWidth, t.maxNodeWidth),
    rowGap: Math.max(t.rowGap, r + 18),
    columnGap: Math.max(t.columnGap, a + 20),
    regionGap: Math.max(t.regionGap, a - 32)
  }, f = c.terminalPlacement !== "auto", h = f ? n.nodes.find((m) => m.type === "start") : void 0, u = f ? n.nodes.find((m) => m.type === "end") : void 0, g = n.nodes.filter((m) => m !== h && m !== u), p = n.regions ?? [], x = g.filter((m) => !m.regionId), d = [
    ...x.length ? [{ region: void 0, nodes: x }] : [],
    ...p.map((m) => ({
      region: m,
      nodes: g.filter((j) => j.regionId === m.id)
    }))
  ], y = d.filter((m) => m.nodes.length).map((m) => m.nodes.length).sort((m, j) => m - j), M = y.length ? y[Math.floor((y.length - 1) / 2)] : 1, z = Math.max(
    1,
    Math.min(
      c.maxNodesPerColumn,
      c.balanceRegions ? Math.max(3, M) : c.maxNodesPerColumn
    )
  );
  let v = 0;
  const H = [], b = d.map((m) => {
    const j = oo(m.nodes, n.edges), Y = Math.max(1, Math.ceil(j.length / z)), st = [];
    for (let tt = 0; tt < Y; tt++) {
      const vt = j.slice(tt * z, (tt + 1) * z).map((Qt, ct) => ({
        node: Qt,
        column: v,
        row: tt % 2 ? z - 1 - ct : ct,
        initialRow: tt % 2 ? z - 1 - ct : ct
      }));
      st.push(vt), H.push(vt), v++;
    }
    return { ...m, count: Y, cells: st.flat() };
  }), L = Math.max(1, ...H.flat().map((m) => m.row + 1));
  c.optimizeAlignment && no(H, n.edges, L);
  const N = new Map(
    n.nodes.map((m) => [
      m.id,
      eo(
        m,
        Gt(e[m.type], m.style),
        c.nodeWidth,
        c.maxNodeHeight,
        s
      )
    ])
  ), Q = (m) => N.get(m.id).height, E = Array(L).fill(64);
  for (const m of H.flat())
    E[m.row] = Math.max(E[m.row], Q(m.node));
  let _ = 0;
  const G = E.map((m, j) => {
    j && (_ += c.rowGap);
    const Y = _ + m / 2;
    return _ += m, Y;
  }), V = p.length ? 26 : 0, I = (m) => m * c.nodeWidth + (m - 1) * c.columnGap + V * 2, W = b.length ? b.reduce((m, j) => m + I(j.count), 0) + (b.length - 1) * c.regionGap : c.nodeWidth, $ = W + c.padding * 2, w = n.title && c.showTitle ? lt(n.title, W, 18).length * 26 + 22 : 0, k = Math.max(48, r + 18), C = h ? Q(h) + k : 0, P = c.padding + w + C;
  let F = c.padding;
  const T = [], R = [], U = ae(s, e.fontSize);
  let O = p.length ? 44 : 0;
  for (const m of b)
    if (m.region) {
      const j = I(m.count) - 52;
      O = Math.max(
        O,
        lt(m.region.label, j, U.titleSize).length * U.titleStep + (m.region.description ? lt(m.region.description, j, U.descriptionSize).length * U.descriptionStep : 0) + 28
      );
    }
  const A = new Map(H.flat().map((m) => [m.node.id, m]));
  let Z = p.length ? 28 : 0, X = V;
  for (const { edge: m, height: j } of l) {
    const Y = A.get(m.source), st = A.get(m.target);
    if (!Y || !st || Y.row !== st.row) continue;
    const tt = j / 2 + 8, $t = G[Y.row];
    Z = Math.max(Z, tt - $t), X = Math.max(X, tt - (_ - $t));
  }
  const q = O + Z, et = q + _ + X;
  for (const m of b) {
    const j = I(m.count);
    R.push({ cells: m.cells, x: F + V }), m.region && T.push({
      region: m.region,
      x: F,
      y: P,
      width: j,
      height: et,
      style: Gt(e.region, m.region.style),
      titleLines: lt(m.region.label, j - 52, U.titleSize),
      descriptionLines: m.region.description ? lt(m.region.description, j - 52, U.descriptionSize) : [],
      headerHeight: O,
      columns: m.count
    }), F += j + c.regionGap;
  }
  let B = T[0]?.x ?? 0;
  T.forEach((m, j) => {
    const Y = T[j + 1], st = m.x + m.width, tt = Y ? (st + Y.x) / 2 : st;
    m.lane = { x: B, y: m.y, width: tt - B, height: m.height }, B = tt;
  });
  const J = P + q, K = [];
  function rt(m, j, Y, st, tt) {
    const { height: $t, style: vt, lines: Qt, symbol: ct } = N.get(m.id), Bt = {
      node: m,
      x: j,
      y: Y,
      width: c.nodeWidth,
      height: $t,
      style: vt,
      lines: Qt,
      row: st,
      column: tt
    };
    ct && (Bt.symbol = {
      x: j + Bt.width / 2 - ct.width / 2,
      y: Y + $t / 2 - ct.height / 2,
      ...ct
    }), K.push(Bt);
  }
  for (const m of R) {
    const j = m.cells[0]?.column ?? 0;
    for (const Y of m.cells)
      rt(
        Y.node,
        m.x + (Y.column - j) * (c.nodeWidth + c.columnGap),
        J + G[Y.row] - Q(Y.node) / 2,
        Y.row,
        Y.column
      );
  }
  const dt = b.length ? P + et : c.padding + w + C, nt = c.terminalPlacement === "left" ? c.padding + V : ($ - c.nodeWidth) / 2;
  h && rt(h, nt, c.padding + w, -1, -1), u && rt(u, nt, dt + k, L, -1);
  const ft = Math.max(
    180,
    dt + (u ? k + Q(u) : 0) + c.padding
  ), wt = Je(
    K,
    T,
    n.edges,
    $,
    ft,
    e
  );
  return {
    width: $,
    height: ft,
    nodes: K,
    regions: T,
    edges: wt,
    theme: e,
    options: c
  };
}
function St(n, s, i) {
  return n.map((o, e) => `<tspan x="${s}" dy="${e ? i : 0}">${S(o)}</tspan>`).join("");
}
function io(n, s) {
  const { style: i, node: o, lines: e, symbol: t } = n, { x: l, y: r, width: a, height: c } = t ?? n, f = l + a / 2, h = r + c / 2, u = o.type, g = u === "start" || u === "end", p = s && !g ? s.fill(u, i.fill, o.style?.fill) : i.fill, x = `stroke="${S(i.stroke)}" stroke-width="${i.lineWidth}"`, d = `fill="${S(p)}" ${x}${s && !g ? s.shadow : ""}`;
  let y;
  if (u === "decision")
    y = `<polygon points="${f},${r} ${l + a},${h} ${f},${r + c} ${l},${h}" ${d}/>`;
  else if (t && u === "start")
    y = `<circle cx="${f}" cy="${h}" r="${a / 2}" ${d}/>`;
  else if (t && u === "end") {
    const b = a / 2 - Math.max(4, i.lineWidth / 2 + 2);
    y = `<circle cx="${f}" cy="${h}" r="${a / 2}" fill="#ffffff" ${x}/><circle cx="${f}" cy="${h}" r="${b}" fill="${S(p)}"/>`;
  } else o.shape === "ellipse" ? y = `<ellipse cx="${f}" cy="${h}" rx="${a / 2}" ry="${c / 2}" ${d}/>` : y = `<rect x="${l}" y="${r}" width="${a}" height="${c}" rx="${g ? c / 2 : i.radius}" ${d}/>`;
  const M = i.fontSize * 1.45, z = t ? l + a + It : f, v = t ? h - It - e.length * M + i.fontSize : h - (e.length - 1) * i.fontSize * 0.725 + i.fontSize * 0.35, H = `<text x="${z}" y="${v}" text-anchor="${t ? "start" : "middle"}" fill="${S(i.textColor)}" font-family="${S(i.fontFamily)}" font-size="${i.fontSize}" font-weight="${i.fontWeight}">${St(e, z, M)}</text>`;
  return `<g data-node-id="${S(o.id)}" data-node-type="${o.type}"><title>${S(o.label)}</title>${y}${H}</g>`;
}
function ro(n, s, i) {
  const { points: o, style: e } = n, t = S(e.stroke);
  let l = "";
  if (e.arrow && o.length > 1) {
    const r = o.at(-1), a = o.at(-2), c = 7 + e.lineWidth, f = Math.sign(r.x - a.x), h = Math.sign(r.y - a.y), u = r.x - f * c, g = r.y - h * c, p = `${u + h * c * 0.45},${g - f * c * 0.45}`, x = `${u - h * c * 0.45},${g + f * c * 0.45}`, d = s ? e.lineWidth / 2 : 0, y = Math.abs(h) * c * 0.45, M = Math.abs(f) * c * 0.45;
    i.push({
      x: Math.min(r.x, u - y) - d,
      y: Math.min(r.y, g - M) - d,
      width: Math.abs(f) * c + 2 * (y + d),
      height: Math.abs(h) * c + 2 * (M + d)
    }), l = s ? `<polyline points="${p} ${r.x},${r.y} ${x}" fill="none" stroke="${t}" stroke-width="${e.lineWidth}" stroke-linejoin="round" stroke-linecap="round"/>` : `<polygon points="${r.x},${r.y} ${p} ${x}" fill="${t}"/>`;
  }
  return l;
}
function so(n, s, i, o, e, t) {
  const { style: l } = n, r = S(l.stroke), a = l.dashed ? ` stroke-dasharray="${i ? "4 3" : "6 5"}"` : "";
  return `<g data-edge-source="${S(n.edge.source)}" data-edge-target="${S(n.edge.target)}" data-edge-index="${s}"><path d="${o}"${e} fill="none" stroke="${r}" stroke-width="${l.lineWidth}" stroke-linejoin="round" stroke-linecap="round"${a}/>${t}</g>`;
}
function ao(n, s = Rt, i = {}, o = {}, e = "uis-flow") {
  const t = le(n, s, i, o), l = s === "yunlong", r = e.replace(/[^A-Za-z0-9_-]/g, "") || "uis-flow", a = l ? Ie(i, r) : void 0, c = n.title ?? "流程图", f = l ? 400 : 600, h = ae(s, t.theme.fontSize), u = [], g = t.regions.map((W, $) => {
    const { x: w, y: k, width: C, height: P } = W.lane ?? W, F = t.options.regionHeaderAlign ?? "left", T = F === "center" ? w + C / 2 : F === "right" ? w + C - 26 : w + 26, R = F === "center" ? "middle" : F === "right" ? "end" : "start", U = W.titleLines.length * h.titleStep, O = U + W.descriptionLines.length * h.descriptionStep, A = k + (W.headerHeight - O) / 2, Z = A + h.titleStep / 2 + h.titleSize * 0.35, X = A + U + h.descriptionStep / 2 + h.descriptionSize * 0.35, q = `<rect x="${w}" y="${k}" width="${C}" height="${W.headerHeight}" fill="${S(W.style.fill)}"/>`;
    $ && u.push(`<path d="M${w} ${k}v${P}" stroke="${S(W.style.stroke)}"/>`);
    const et = `<text data-region-field="label" x="${T}" y="${Z}" font-size="${h.titleSize}" font-weight="${f}" fill="${S(W.style.titleColor)}">${St(W.titleLines, T, h.titleStep)}</text>`, B = W.descriptionLines.length ? `<text data-region-field="description" x="${T}" y="${X}" font-size="${h.descriptionSize}" fill="${S(W.style.textColor)}">${St(W.descriptionLines, T, h.descriptionStep)}</text>` : "";
    return `<g data-region-id="${S(W.region.id)}" text-anchor="${R}">${q}${et}${B}</g>`;
  }).join("");
  let p = "";
  const x = t.regions[0], d = t.regions.at(-1);
  if (x && d) {
    const { x: W, y: $, height: w } = x.lane ?? x, k = d.lane ?? d, C = k.x + k.width - W, P = S(x.style.stroke);
    p = `<g data-swimlane-pool="true">${g}<g fill="none" stroke="${P}" stroke-width="1"><rect x="${W}" y="${$}" width="${C}" height="${w}"/><path d="M${W} ${$ + x.headerHeight}h${C}"/>${u.join("")}</g></g>`;
  }
  const y = [], M = t.edges.map((W) => ro(W, l, y)), z = Fe(t, y), v = [], H = `x="0" y="0" width="${t.width}" height="${t.height}"`, b = t.edges.map((W, $) => {
    const w = z[$];
    let k = "";
    if (w.masks.length) {
      const C = `${r}-crossing-${$}`, P = w.masks.map(
        ({ data: F, width: T }) => `<path d="${F}" fill="none" stroke="black" stroke-width="${T}"/>`
      ).join("");
      v.push(
        `<mask id="${C}" maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse" ${H}><rect ${H} fill="white"/>${P}</mask>`
      ), k = ` mask="url(#${C})"`;
    }
    return so(W, $, l, w.data, k, M[$]);
  }).join(""), L = v.length ? `<defs>${v.join("")}</defs>` : "", N = t.nodes.map((W) => io(W, a)).join(""), Q = t.edges.map((W, $) => {
    const { label: w } = W;
    if (!w) return "";
    const k = w.x + w.width / 2, C = l ? "" : ` stroke="${S(t.theme.region.stroke)}" stroke-width=".7"`, P = `<rect x="${w.x}" y="${w.y}" width="${w.width}" height="${w.height}" rx="${l ? 4 : 5}" fill="${S(t.theme.background)}"${C}/>`, F = `<text x="${k}" y="${w.y + 16}" font-size="12" text-anchor="middle" fill="${S(W.style.textColor)}">${St(w.lines, k, 17)}</text>`;
    return `<g data-edge-label="${S(W.edge.label)}" data-edge-index="${$}">${P}${F}</g>`;
  }).join(""), E = t.options.padding, _ = n.title && t.options.showTitle ? `<text data-flow-title="true" x="${E}" y="${E + 18}" font-size="18" font-weight="${f}" fill="${S(t.theme.region.titleColor)}">${St(lt(n.title, t.width - E * 2, 18), E, 26)}</text>` : "", G = l ? ` font-size="${t.theme.fontSize}" font-weight="400"` : "", V = `<rect data-background="true" width="${t.width}" height="${t.height}" fill="${S(t.theme.background)}"/>`, I = n.nodes.length ? "" : `<text x="${t.width / 2}" y="${t.height / 2}" text-anchor="middle" fill="${S(t.theme.region.textColor)}">暂无节点，请添加活动或判断</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${t.width}" height="${t.height}" viewBox="0 0 ${t.width} ${t.height}" role="img" aria-label="${S(c)}" style="display:block;max-width:100%;height:auto" font-family="${S(t.theme.fontFamily)}"${G}><title>${S(c)} — 流程图</title>${a?.defs ?? ""}${L}${V}${_}${p}${b}${N}${Q}${I}</svg>`;
}
function lo(n, s) {
  const i = n.closest("[data-node-id],[data-region-field],[data-edge-index],[data-flow-title]");
  if (!i) return;
  const o = i.getAttribute("data-node-id");
  if (o !== null) {
    const t = s.nodes.find((l) => l.id === o);
    return t ? {
      label: "编辑节点文字",
      text: t.label,
      element: i.querySelector("text") ?? i,
      apply: (l) => ({
        ...s,
        nodes: s.nodes.map((r) => r === t ? { ...r, label: l } : r)
      })
    } : void 0;
  }
  const e = i.getAttribute("data-region-field");
  if (e === "label" || e === "description") {
    const t = i.closest("[data-region-id]")?.getAttribute("data-region-id"), l = s.regions?.find((r) => r.id === t);
    return l ? {
      label: e === "label" ? "编辑区域名称" : "编辑区域说明",
      text: l[e] ?? "",
      element: i,
      apply: (r) => ({
        ...s,
        regions: s.regions?.map((a) => a !== l ? a : e === "label" ? { ...a, label: r } : { ...a, description: r || void 0 })
      })
    } : void 0;
  }
  if (i.hasAttribute("data-edge-index")) {
    const t = Number(i.getAttribute("data-edge-index")), l = s.edges[t];
    return l ? {
      label: "编辑连线标注",
      text: l.label ?? "",
      element: i,
      apply: (r) => ({
        ...s,
        edges: s.edges.map((a, c) => c === t ? { ...a, label: r || void 0 } : a)
      })
    } : void 0;
  }
  if (i.hasAttribute("data-flow-title"))
    return {
      label: "编辑流程图标题",
      text: s.title ?? "",
      element: i,
      apply: (t) => ({ ...s, title: t || void 0 })
    };
}
const co = ["data-editable"], fo = {
  key: 0,
  role: "alert",
  style: { padding: "24px", color: "#b42318" }
}, ho = ["innerHTML"], uo = ["aria-label"], go = /* @__PURE__ */ oe({
  __name: "FlowchartDiagram",
  props: {
    data: {},
    preset: { default: Rt },
    theme: { default: () => ({}) },
    options: { default: () => ({}) },
    editable: { type: Boolean }
  },
  emits: ["error", "exported", "update:data"],
  setup(n, { expose: s, emit: i }) {
    const o = n, e = i, t = `uis-flow-${ce()}`, l = Yt(() => {
      try {
        return {
          svg: ao(o.data, o.preset, o.theme, o.options, t),
          error: null
        };
      } catch (d) {
        return { svg: "", error: d instanceof Error ? d : new Error(String(d)) };
      }
    });
    Ft(
      () => l.value.error,
      (d) => {
        d && e("error", d);
      },
      { immediate: !0 }
    );
    const r = At(null), a = At(""), c = ee();
    Ft(
      [() => o.editable, () => o.data, () => l.value.svg],
      () => {
        c.value = void 0;
      }
    );
    async function f(d) {
      if (!o.editable || !(d.target instanceof Element) || !(d.currentTarget instanceof HTMLElement)) return;
      const y = lo(d.target, o.data);
      if (!y) return;
      const M = d.currentTarget.getBoundingClientRect(), z = y.element.getBoundingClientRect(), v = y.element.hasAttribute("data-edge-source"), H = (v ? d.clientX : z.left + z.width / 2) - M.left, b = (v ? d.clientY : z.top + z.height / 2) - M.top, L = Math.min(240, Math.max(0, M.width - 8)), N = Math.max(4, Math.min(H - L / 2, M.width - L - 4)), Q = Math.max(2, Math.min(b - 26, M.height - 54));
      a.value = y.text, c.value = { label: y.label, text: y.text, apply: y.apply, left: N, top: Q, width: L }, await ue(), r.value?.focus({ preventScroll: !0 }), r.value?.select();
    }
    function h() {
      const d = c.value;
      if (c.value = void 0, !d || a.value === d.text) return;
      const y = a.value.trim();
      if (y !== d.text)
        try {
          const M = d.apply(y);
          le(M, o.preset, o.theme, o.options), e("update:data", M);
        } catch (M) {
          e("error", M instanceof Error ? M : new Error(String(M)));
        }
    }
    function u(d) {
      d.isComposing || d.keyCode === 229 || (d.key === "Escape" ? (d.preventDefault(), d.stopPropagation(), c.value = void 0) : d.key === "Enter" && !d.shiftKey && (d.preventDefault(), h()));
    }
    function g() {
      if (l.value.error) throw l.value.error;
      return l.value.svg;
    }
    async function p(d) {
      try {
        const y = await _t(g(), d);
        return e("exported", y), y;
      } catch (y) {
        throw e("error", y), y;
      }
    }
    async function x(d) {
      try {
        await se(g(), { filename: "flowchart", ...d });
      } catch (y) {
        throw e("error", y), y;
      }
    }
    return s({ getSvg: g, exportImage: p, download: x }), (d, y) => (ut(), gt("div", {
      class: "flowchart-diagram",
      style: jt(n.editable ? { position: "relative" } : void 0),
      "data-editable": n.editable || void 0
    }, [
      l.value.error ? (ut(), gt("div", fo, ne(l.value.error.message), 1)) : (ut(), gt("div", {
        key: 1,
        onClick: f,
        innerHTML: l.value.svg
      }, null, 8, ho)),
      c.value ? de((ut(), gt("textarea", {
        key: 2,
        ref_key: "input",
        ref: r,
        "onUpdate:modelValue": y[0] || (y[0] = (M) => a.value = M),
        "aria-label": c.value.label,
        rows: "2",
        style: jt([{ position: "absolute", "z-index": "1", "box-sizing": "border-box", height: "52px", resize: "none", background: "#fff", color: "#182d48", border: "1px solid #1d5bd6", "border-radius": "6px", outline: "2px solid #a9c8ff", padding: "5px 8px", font: "14px/20px 'Microsoft YaHei', sans-serif", "box-shadow": "0 4px 12px #13295120" }, { left: c.value.left + "px", top: c.value.top + "px", width: c.value.width + "px" }]),
        onBlur: h,
        onKeydown: u
      }, null, 44, uo)), [
        [fe, a.value]
      ]) : he("", !0)
    ], 12, co));
  }
}), po = {
  install(n) {
    n.component("FishboneDiagram", He), n.component("FlowchartDiagram", go);
  }
};
export {
  Nt as FLOWCHART_LIMITS,
  He as FishboneDiagram,
  go as FlowchartDiagram,
  pt as TREE_LIMITS,
  $e as countNodes,
  po as default,
  Ge as defaultFlowchartOptions,
  Rt as defaultFlowchartPreset,
  se as downloadSvgImage,
  _t as exportSvgImage,
  Xt as fishboneAppearanceOptions,
  Tt as fishboneThemes,
  Be as flowchartThemes,
  xe as layoutFishbone,
  le as layoutFlowchart,
  Ee as renderFishboneSvg,
  ao as renderFlowchartSvg,
  Oe as resolveFlowchartOptions,
  Ne as resolveFlowchartTheme,
  me as resolveTheme,
  De as validateFlowchart,
  ge as validateTree
};
