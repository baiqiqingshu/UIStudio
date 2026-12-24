import { ref as Ft, shallowRef as ne, watch as Tt, defineComponent as ie, computed as Gt, openBlock as ut, createElementBlock as gt, normalizeStyle as jt, unref as bt, toDisplayString as re, useId as he, withDirectives as ue, vModelText as ge, createCommentVNode as $e, nextTick as pe } from "vue";
const pt = { nodes: 500, depth: 12, labelLength: 120, headLabelLength: 500 };
function ye(n) {
  let s = 0;
  const i = /* @__PURE__ */ new WeakSet(), o = (e, t, a) => {
    if (!e || typeof e != "object" || Array.isArray(e))
      throw new Error(`${a} 必须是节点对象`);
    if (i.has(e)) throw new Error(`${a} 包含循环或重复节点引用`);
    if (i.add(e), ++s > pt.nodes) throw new Error(`最多支持 ${pt.nodes} 个节点`);
    if (t > pt.depth) throw new Error(`最多支持 ${pt.depth} 层树结构`);
    const r = e;
    if (typeof r.label != "string" || !r.label.trim())
      throw new Error(`${a}.label 必须是非空字符串`);
    const l = t === 1 ? pt.headLabelLength : pt.labelLength;
    if (Array.from(r.label).length > l) throw new Error(`${a}.label 最多 ${l} 个字符`);
    if (r.id !== void 0 && typeof r.id != "string")
      throw new Error(`${a}.id 必须是字符串`);
    if (r.children !== void 0) {
      if (!Array.isArray(r.children)) throw new Error(`${a}.children 必须是数组`);
      r.children.forEach((c, f) => o(c, t + 1, `${a}.children[${f}]`));
    }
  };
  o(n, 1, "data");
}
function me(n) {
  return 1 + (n.children ?? []).reduce((s, i) => s + me(i), 0);
}
const se = { min: 240, max: 960 }, Vt = {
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
}, xe = {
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
function we(n, s, i = 0) {
  const [o, e, t, a, r, l] = xe[n], c = Math.sqrt(Math.max(1, i / (2 * t))), f = s ?? Math.min(se.max, Math.ceil(o * c));
  return {
    width: f,
    minHeight: e,
    textWidth: t * f / o,
    textCenter: a,
    textY: r,
    textHeightRatio: l
  };
}
function ae(n, s, i, o, e, t) {
  const a = t === "curved" ? 60 * e * (1 - e) : t === "jointed" ? 18 * (1 - Math.abs(2 * e - 1)) : 0;
  return { x: n + (i - n) * e + a, y: s + (o - s) * e };
}
function at(n) {
  return { ...n, backgroundPattern: "plain", patternColor: n.spineColor };
}
const Pt = {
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
function qt(n) {
  return typeof n == "string" && n.trim() !== "" && !/url\s*\(/i.test(n);
}
function be(n = "ocean", s = {}) {
  if (typeof n != "string" || !Object.prototype.hasOwnProperty.call(Pt, n))
    throw new Error(`未知样式：${String(n)}`);
  if (!s || typeof s != "object" || Array.isArray(s))
    throw new Error("theme 必须为对象");
  const i = Pt[n], o = Object.fromEntries(
    Object.entries(s).filter(([, l]) => l !== void 0)
  ), e = { ...i, ...o };
  if (o.patternColor === void 0 && (e.patternColor = e.spineColor), !Array.isArray(e.branchColors) || !e.branchColors.length)
    throw new Error("branchColors 至少需要一种颜色");
  if (e.branchColors = [...e.branchColors], !e.branchColors.every(qt)) throw new Error("branchColors 包含无效颜色");
  for (const l of Object.keys(
    Vt
  ))
    if (!Vt[l].includes(e[l]))
      throw new Error(`${l} 不支持样式：${String(e[l])}`);
  if (!["plain", "grid", "dots"].includes(e.backgroundPattern))
    throw new Error("backgroundPattern 必须为 plain / grid / dots");
  for (const l of [
    "background",
    "spineColor",
    "patternColor",
    "textColor",
    "mutedColor",
    "headBackground",
    "headTextColor"
  ])
    if (!qt(e[l])) throw new Error(`${l} 必须是非空的本地颜色字符串`);
  if (typeof e.fontFamily != "string" || !e.fontFamily.trim())
    throw new Error("fontFamily 必须是非空字符串");
  const { headWidth: t } = e, { min: a, max: r } = se;
  if (t !== void 0 && (!Number.isFinite(t) || t < a || t > r))
    throw new Error(`headWidth 必须是 ${a}–${r} 之间的有限数值`);
  for (const l of ["fontSize", "lineWidth", "nodeRadius"])
    if (!Number.isFinite(e[l]) || e[l] < (l === "nodeRadius" ? 0 : 0.1))
      throw new Error(`${l} 必须是有效正数`);
  if (e.fontSize > 40 || e.lineWidth > 12 || e.nodeRadius > 40)
    throw new Error("字体最大为 40，线宽最大为 12，圆角最大为 40");
  return e;
}
function ot(n, s) {
  return Array.from(n).reduce((i, o) => {
    const e = /[MW@%]/.test(o) ? 1 : /[A-Z]/.test(o) ? 0.78 : /[\u0000-\u00ff]/.test(o) ? 0.65 : 1.05;
    return i + e * s;
  }, 0);
}
function zt(n, s, i) {
  const o = [];
  let e = "";
  for (const t of n)
    t === `
` || e && ot(e + t, i) > s ? (o.push(e), e = t === `
` ? "" : t) : e += t;
  return o.push(e), o;
}
function ke(n, s = "ocean", i = {}) {
  ye(n);
  const o = be(s, i), { fontSize: e } = o, t = e * 1.4, a = (n.children ?? []).map((z, _) => {
    const O = [];
    let V = 0, P = 0;
    const W = ($, b, k) => {
      const E = zt($.label, 210, e), Q = O.length;
      O.push({ node: $, depth: b, parent: k, text: E, offset: V }), V += E.length * t + 20, P = Math.max(P, b), $.children?.forEach((T) => W(T, b + 1, Q));
    };
    return z.children?.forEach(($) => W($, 0, -1)), { node: z, index: _, rows: O, span: Math.max(145, V + 60), width: 400 + P * 20 };
  }), r = Math.max(145, ...a.filter((z) => z.index % 2 === 0).map((z) => z.span)), l = Math.max(
    145,
    ...a.filter((z) => z.index % 2 === 1).map((z) => z.span)
  ), c = e + 1, f = Math.max(
    78,
    ...a.map((z) => zt(z.node.label, 230, c).length * c * 1.4 + 48)
  ), h = e + 3, u = Math.max(
    ...n.label.split(`
`).map((z) => ot(z, h))
  ), g = we(o.headStyle, o.headWidth, u), p = zt(n.label, g.textWidth, h), y = Math.max(
    g.minHeight,
    (p.length * h * 1.4 + 12) / g.textHeightRatio
  ), d = Math.max(f + r, y / 2 + 20), m = Math.max(d + l + f, d + y / 2 + 20), S = [];
  for (let z = 0; z < Math.ceil(a.length / 2); z++)
    S.push(Math.max(a[z * 2]?.width ?? 0, a[z * 2 + 1]?.width ?? 0));
  const C = Math.max(850, S.reduce((z, _) => z + _, 0) + g.width + 130), v = C - g.width - 16, L = o.lineWidth * 0.65, w = [], H = [], N = [], R = (z, _, O, V, P, W, $ = "connector") => w.push({ x1: z, y1: _, x2: O, y2: V, color: P, width: W, opacity: 1, kind: $ });
  R(
    74,
    d,
    v + g.width * 0.22,
    d,
    o.spineColor,
    o.lineWidth + 1,
    "spine"
  );
  for (const z of a) {
    const _ = Math.floor(z.index / 2), O = 100 + S.slice(0, _).reduce((F, X) => F + X, 0), V = S[_], P = z.index % 2 === 0 ? -1 : 1, W = P === -1 ? r : l, $ = O + V - 18, b = $ - 135, k = d + P * W, E = o.branchColors[z.index % o.branchColors.length];
    R($, d, b, k, E, o.lineWidth, "bone");
    const Q = zt(z.node.label, 230, c), T = Q.length * c * 1.4 + 32, B = P === -1 ? k - T - 8 : k + 8, j = Math.max(110, Math.min(294, ot(z.node.label, c) + 64));
    N.push({
      kind: "category",
      direction: P,
      x: b - j / 2,
      y: B,
      width: j,
      height: T,
      fill: o.background,
      stroke: E,
      radius: o.nodeRadius
    }), H.push({
      x: b,
      y: B + c + 16 + (o.categoryStyle === "fin" ? P * 6 : 0),
      lines: Q,
      color: E,
      size: c,
      weight: 600,
      anchor: "middle"
    });
    const Z = P === -1 ? k + 26 : d + 30, Y = z.rows.map((F) => ({
      x: O + F.depth * 20,
      y: Z + F.offset
    }));
    z.rows.forEach((F, X) => {
      const U = Y[X], K = U.y + F.text.length * t + 3;
      if (H.push({
        x: U.x + 5,
        y: U.y + e,
        lines: F.text,
        color: F.depth === 0 ? o.textColor : o.mutedColor,
        size: e,
        weight: 500,
        anchor: "start"
      }), F.parent === -1) {
        const nt = ae(
          $,
          d,
          b,
          k,
          Math.abs(K - d) / W,
          o.boneStyle
        ), G = Math.max(...F.text.map((tt) => ot(tt, e)));
        o.causeStyle === "card" && N.push({
          kind: "cause",
          x: U.x - 2,
          y: U.y - 6,
          width: G + 18,
          height: F.text.length * t + 12,
          fill: o.background,
          stroke: E,
          radius: Math.min(o.nodeRadius, 8)
        }), R(
          o.causeStyle === "card" ? U.x + G + 16 : U.x,
          K,
          nt.x,
          K,
          E,
          L,
          "cause"
        );
      } else {
        const nt = Y[F.parent], G = z.rows[F.parent], tt = nt.y + G.text.length * t + 3, J = U.x - 10;
        R(J, tt, J, K, E, L), R(
          J,
          K,
          U.x + Math.max(...F.text.map((rt) => ot(rt, e))) + 8,
          K,
          E,
          L
        );
      }
    });
  }
  return N.push({
    kind: "head",
    x: v,
    y: d - y / 2,
    width: g.width,
    height: y,
    fill: o.headBackground,
    stroke: o.spineColor,
    radius: o.headStyle === "label" ? o.nodeRadius : o.nodeRadius + 4
  }), H.push({
    x: v + g.width * g.textCenter,
    y: d + y * (g.textY - 0.5) - (p.length - 1) * h * 0.7 + h * 0.3,
    lines: p,
    color: o.headTextColor,
    size: h,
    weight: 600,
    anchor: "middle"
  }), { width: C, height: m, lines: w, labels: H, boxes: N, theme: o };
}
function M(n) {
  return n.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").replace(
    /[&<>"']/g,
    (s) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[s]
  );
}
const D = (n, s = "") => `<path d="${n}" ${s}/>`, It = (n, s, i, o = "") => `<circle cx="${n}" cy="${s}" r="${i}" ${o}/>`, Ct = (n, s = n.radius) => `<rect x="${n.x}" y="${n.y}" width="${n.width}" height="${n.height}" rx="${s}"/>`;
function Se(n, s) {
  const { x: i, y: o, width: e, height: t } = n, a = s.theme, r = (g, p) => `${i + e * g} ${o + t * p}`, l = a.headStyle, c = !["rounded", "label"].includes(l), f = `data-part="head" data-style="${l}" fill="${M(n.fill)}" stroke="${M(c ? a.headTextColor : n.stroke)}" stroke-opacity="${c ? 0.4 : 1}" stroke-width="${c ? Math.max(1, a.lineWidth * 0.65) : a.lineWidth}" stroke-linejoin="round"`;
  let h = "", u = "";
  if (l === "fish" ? u = `M${r(0.11, 0.12)} C${r(0.23, 0.035)} ${r(0.65, 0.12)} ${r(0.9, 0.36)} Q${r(0.975, 0.44)} ${r(0.985, 0.52)} C${r(0.76, 0.72)} ${r(0.38, 0.955)} ${r(0.13, 0.92)} Q${r(0.045, 0.91)} ${r(0.065, 0.8)} C${r(0.13, 0.61)} ${r(0.13, 0.4)} ${r(0.065, 0.23)} Q${r(0.045, 0.16)} ${r(0.11, 0.12)} Z` : l === "slim" ? u = `M${r(0.075, 0.5)} C${r(0.075, 0.25)} ${r(0.29, 0.12)} ${r(0.56, 0.13)} C${r(0.8, 0.14)} ${r(0.965, 0.32)} ${r(0.98, 0.5)} C${r(0.965, 0.68)} ${r(0.8, 0.86)} ${r(0.56, 0.87)} C${r(0.29, 0.88)} ${r(0.075, 0.75)} ${r(0.075, 0.5)} Z` : l === "shark" ? u = `M${r(0.085, 0.085)} C${r(0.31, 0.025)} ${r(0.76, 0.12)} ${r(0.98, 0.43)} L${r(0.74, 0.5)} Q${r(0.83, 0.58)} ${r(0.935, 0.61)} C${r(0.745, 0.845)} ${r(0.43, 0.96)} ${r(0.095, 0.935)} Q${r(0.17, 0.5)} ${r(0.085, 0.085)} Z` : l === "roundfish" ? u = `M${r(0.13, 0.045)} C${r(0.37, 0.065)} ${r(0.745, 0.21)} ${r(0.955, 0.42)} Q${r(1, 0.5)} ${r(0.955, 0.58)} C${r(0.745, 0.79)} ${r(0.37, 0.935)} ${r(0.13, 0.955)} Q${r(0.055, 0.96)} ${r(0.055, 0.865)} L${r(0.055, 0.135)} Q${r(0.055, 0.04)} ${r(0.13, 0.045)} Z` : l === "carp" ? u = `M${r(0.075, 0.5)} C${r(0.075, 0.225)} ${r(0.225, 0.055)} ${r(0.44, 0.055)} C${r(0.67, 0.055)} ${r(0.88, 0.29)} ${r(0.975, 0.455)} Q${r(1, 0.5)} ${r(0.975, 0.545)} C${r(0.88, 0.71)} ${r(0.67, 0.945)} ${r(0.44, 0.945)} C${r(0.225, 0.945)} ${r(0.075, 0.775)} ${r(0.075, 0.5)} Z` : l === "sunfish" ? u = `M${r(0.1, 0.055)} C${r(0.43, 0.015)} ${r(0.76, 0.16)} ${r(0.98, 0.395)} L${r(0.65, 0.505)} Q${r(0.76, 0.6)} ${r(0.915, 0.65)} C${r(0.73, 0.865)} ${r(0.45, 0.98)} ${r(0.105, 0.945)} Q${r(0.2, 0.5)} ${r(0.1, 0.055)} Z` : l === "triangle" ? u = `M${r(0.12, 0.06)} L${r(0.965, 0.465)} Q${r(1, 0.5)} ${r(0.965, 0.535)} L${r(0.12, 0.94)} Q${r(0.075, 0.965)} ${r(0.075, 0.91)} L${r(0.075, 0.09)} Q${r(0.075, 0.035)} ${r(0.12, 0.06)} Z` : l === "rounded" ? h = Ct(n, Math.min(t / 2, 38)) : h = Ct(n), c) {
    let g = "";
    const p = l === "shark" || l === "sunfish";
    if (l === "fish" || l === "slim" || p || l === "carp") {
      const y = i + e * (p ? 0.4 : l === "slim" ? 0.84 : 0.67), d = o + t * (l === "slim" ? 0.32 : 0.25);
      g += It(
        y,
        d,
        l === "slim" ? 3.2 : 4,
        `data-feature="eye" fill="${M(a.headTextColor)}" stroke="none" opacity=".75"`
      );
    }
    ["triangle", "roundfish"].includes(l) || (g += D(
      `M${r(0.15, 0.3)} C${r(0.12, 0.41)} ${r(0.12, 0.59)} ${r(0.15, 0.7)}`,
      `data-feature="gill" fill="none" stroke="${M(a.headTextColor)}" stroke-width="1.2" stroke-opacity=".27" stroke-linecap="round"`
    )), l === "slim" && (g += D(
      `M${r(0.915, 0.58)} Q${r(0.946, 0.59)} ${r(0.97, 0.55)}`,
      `data-feature="mouth" fill="none" stroke="${M(a.headTextColor)}" stroke-width="1" stroke-opacity=".5" stroke-linecap="round"`
    )), h = D(u, `data-feature="silhouette"${p ? ' data-mouth="notch"' : ""}`) + g;
  }
  return `<g ${f}>${h}</g>`;
}
function Me(n, s) {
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
    for (const a of [-23, -11, 0, 11, 23])
      t += D(`M${o - 3} ${e} L21 ${e + a}`, 'fill="none" opacity=".3"');
  } else i.tailStyle === "crescent" ? (t = D(
    `M${o} ${e - 6} Q40 ${e - 10} 15 ${e - 38} Q32 ${e} 15 ${e + 38} Q40 ${e + 10} ${o} ${e + 6} Z`
  ), t += D(`M${o - 6} ${e} H37`, 'fill="none" opacity=".3"')) : t = D(`M28 ${e - 18} L${o} ${e} L28 ${e + 18}`, 'fill="none"');
  return `<g data-part="tail" data-style="${i.tailStyle}" fill="${M(i.headBackground)}" stroke="${M(i.spineColor)}" stroke-width="${i.lineWidth}" stroke-linecap="round" stroke-linejoin="round">${t}</g>`;
}
function Ce(n, s) {
  const { x1: i, x2: o, y1: e } = n, { theme: t } = s, a = o - i, r = Math.max(4, t.lineWidth * 2.2);
  let l = "";
  if (t.spineStyle === "tapered")
    l = D(
      `M${i} ${e} C${i + a * 0.25} ${e - r} ${o - a * 0.2} ${e - r} ${o} ${e - 2} L${o} ${e + 2} C${o - a * 0.2} ${e + r} ${i + a * 0.25} ${e + r} ${i} ${e} Z`,
      `fill="${M(t.spineColor)}" stroke="none" opacity=".85"`
    ), l += D(
      `M${i + 20} ${e} H${o}`,
      `fill="none" stroke-width="${Math.max(0.6, t.lineWidth * 0.4)}"`
    );
  else if (t.spineStyle === "vertebrae") {
    l = D(`M${i} ${e} H${o}`, `stroke-width="${t.lineWidth}"`);
    const c = Math.min(80, Math.floor(a / 27)), f = a / Math.max(1, c);
    for (let h = 1; h < c; h++) {
      const u = i + f * h, g = Math.min(6, f * 0.22);
      l += D(
        `M${u - g} ${e - r} Q${u} ${e - r - 2} ${u + g} ${e - r} Q${u + g - 2} ${e} ${u + g} ${e + r} Q${u} ${e + r + 2} ${u - g} ${e + r} Q${u - g + 2} ${e} ${u - g} ${e - r} Z`,
        `fill="${M(t.headBackground)}" stroke-width="${t.lineWidth * 0.65}"`
      );
    }
  } else t.spineStyle === "double" ? l = D(
    `M${i} ${e} Q${i} ${e - r} ${i + 10} ${e - r} H${o} M${i} ${e} Q${i} ${e + r} ${i + 10} ${e + r} H${o}`,
    `fill="none" stroke-width="${t.lineWidth * 0.8}"`
  ) : l = `<line x1="${i}" y1="${e}" x2="${o}" y2="${e}" stroke-width="${n.width}"/>`;
  return `<g data-part="spine" data-style="${t.spineStyle}" stroke="${M(t.spineColor)}" stroke-linecap="round" fill="none">${l}</g>`;
}
function ve(n, s) {
  const { x1: i, y1: o, x2: e, y2: t, width: a } = n, { theme: r } = s, l = ae(i, o, e, t, 0.5, r.boneStyle);
  let c = "";
  if (r.boneStyle === "curved")
    c = D(
      `M${i} ${o} Q${(i + e) / 2 + 30} ${(o + t) / 2} ${e} ${t}`,
      `fill="none" stroke-width="${a}"`
    );
  else if (r.boneStyle === "tapered") {
    const f = Math.hypot(e - i, t - o), h = Math.max(2.5, a * 1.5), u = -(t - o) / f * h, g = (e - i) / f * h;
    c = D(
      `M${i + u} ${o + g} Q${(i + e) / 2 + u * 0.45} ${(o + t) / 2 + g * 0.45} ${e} ${t} Q${(i + e) / 2 - u * 0.45} ${(o + t) / 2 - g * 0.45} ${i - u} ${o - g} Z`,
      `fill="${M(n.color)}" stroke="none" opacity=".8"`
    );
  } else r.boneStyle === "jointed" ? (c = D(
    `M${i} ${o} L${l.x} ${l.y} L${e} ${t}`,
    `fill="none" stroke-width="${a}"`
  ), c += It(
    l.x,
    l.y,
    Math.max(3, a * 1.6),
    `fill="${M(r.background)}" stroke-width="${a * 0.8}"`
  )) : c = `<line x1="${i}" y1="${o}" x2="${e}" y2="${t}" stroke-width="${a}"/>`;
  return r.boneStyle !== "straight" && (c += It(
    i,
    o,
    Math.max(3, a * 1.7),
    `fill="${M(r.background)}" stroke-width="${a * 0.8}"`
  )), `<g data-part="bone" data-style="${r.boneStyle}" stroke="${M(n.color)}" stroke-linecap="round" stroke-linejoin="round">${c}</g>`;
}
function Ee(n, s) {
  const { x: i, y: o, width: e, height: t } = n, { theme: a } = s;
  let r = "", l = n.fill;
  if (a.categoryStyle === "fin") {
    const f = i + e * 0.5;
    r = n.direction === -1 ? D(
      `M${i + 18} ${o} H${i + e - 18} Q${i + e} ${o} ${i + e} ${o + 14} V${o + t - 24} Q${i + e} ${o + t - 12} ${i + e - 14} ${o + t - 12} H${f + 18} L${f} ${o + t} L${f - 18} ${o + t - 12} H${i + 14} Q${i} ${o + t - 12} ${i} ${o + t - 24} V${o + 14} Q${i} ${o} ${i + 18} ${o} Z`
    ) : D(
      `M${f} ${o} L${f + 18} ${o + 12} H${i + e - 14} Q${i + e} ${o + 12} ${i + e} ${o + 24} V${o + t - 14} Q${i + e} ${o + t} ${i + e - 18} ${o + t} H${i + 18} Q${i} ${o + t} ${i} ${o + t - 14} V${o + 24} Q${i} ${o + 12} ${i + 14} ${o + 12} H${f - 18} Z`
    );
  } else a.categoryStyle === "pill" ? r = Ct(n, Math.min(t / 2, 28)) : a.categoryStyle === "ribbon" ? r = D(
    `M${i} ${o} H${i + e} L${i + e - 12} ${o + t / 2} L${i + e} ${o + t} H${i} L${i + 12} ${o + t / 2} Z`
  ) : r = Ct(n);
  const c = a.categoryStyle === "outline" ? "" : `<g fill="${M(n.stroke)}" fill-opacity=".1" stroke="none">${r}</g>`;
  return `<g data-part="category" data-style="${a.categoryStyle}" fill="${M(l)}" stroke="${M(n.stroke)}" stroke-width="${a.lineWidth * 0.75}" stroke-linejoin="round">${r}${c}</g>`;
}
function ze(n) {
  const s = n.lines.find((t) => t.kind === "spine"), i = n.lines.filter((t) => t.kind === "bone").map((t) => ve(t, n)).join(""), o = n.lines.filter((t) => t.kind === "cause" || t.kind === "connector").map((t) => {
    const a = `<line x1="${t.x1}" y1="${t.y1}" x2="${t.x2}" y2="${t.y2}" stroke="${M(t.color)}" stroke-width="${t.width}" opacity="${t.opacity}" stroke-linecap="round"/>`, r = t.kind === "cause" && n.theme.causeStyle === "dot" ? It(t.x1, t.y1, 2.4, `fill="${M(t.color)}"`) : "";
    return `<g data-part="${t.kind}"${t.kind === "cause" ? ` data-style="${n.theme.causeStyle}"` : ""}>${a}${r}</g>`;
  }).join(""), e = n.boxes.map(
    (t) => t.kind === "head" ? Se(t, n) : t.kind === "category" ? Ee(t, n) : `<g data-part="cause-card" fill="${M(t.fill)}" stroke="${M(t.stroke)}" stroke-opacity=".4" stroke-width=".8">${Ct(t)}</g>`
  ).join("");
  return `${Me(s, n)}${i}${Ce(s, n)}${o}${e}`;
}
function We({ width: n, height: s, theme: i }) {
  const { backgroundPattern: o, patternColor: e } = i;
  if (o === "plain") return "";
  const t = Math.max(24, Math.ceil(Math.max(n, s) / 512)), a = Math.min(t, n) / 2, r = Math.min(t, s) / 2, l = [];
  for (let f = r; f < s; f += t)
    l.push(`M${o === "dots" ? a : 0} ${f}H${n}`);
  if (o === "grid")
    for (let f = a; f < n; f += t) l.push(`M${f} 0V${s}`);
  const c = o === "dots" ? `stroke-width="2.5" stroke-opacity=".2" stroke-linecap="round" stroke-dasharray="0 ${t}"` : 'stroke-width="1" stroke-opacity=".1"';
  return `<path data-background-pattern="${o}" d="${l.join("")}" fill="none" stroke="${M(e)}" ${c}/>`;
}
function He(n, s = "ocean", i = {}) {
  const o = ke(n, s, i), { width: e, height: t, theme: a } = o, r = ze(o), l = o.labels.map(
    (c) => `<text x="${c.x}" y="${c.y}" fill="${M(c.color)}" font-size="${c.size}" font-weight="${c.weight}" text-anchor="${c.anchor}">${c.lines.map((f, h) => `<tspan x="${c.x}" dy="${h === 0 ? 0 : c.size * 1.4}">${M(f)}</tspan>`).join("")}</text>`
  ).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${e}" height="${t}" viewBox="0 0 ${e} ${t}" role="img" aria-label="${M(n.label)}" style="display:block;max-width:100%;height:auto;max-height:100%" font-family="${M(a.fontFamily)}"><title>${M(n.label)} — 鱼骨图</title><rect data-background="true" width="${e}" height="${t}" fill="${M(a.background)}"/>${We(o)}${r}${l}</svg>`;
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
  const a = t.documentElement;
  s.background && a.querySelector("[data-background]")?.setAttribute("fill", s.background);
  const r = new XMLSerializer().serializeToString(a);
  if (i === "svg") return new Blob([r], { type: "image/svg+xml;charset=utf-8" });
  const l = Math.ceil(Number(a.getAttribute("width")) * o), c = Math.ceil(Number(a.getAttribute("height")) * o);
  if (!Number.isFinite(l) || !Number.isFinite(c) || l < 1 || c < 1 || l > 16384 || c > 16384 || l * c > 32e6)
    throw new Error("图片尺寸过大，请降低导出倍率或改用 SVG");
  await document.fonts?.ready;
  const f = URL.createObjectURL(new Blob([r], { type: "image/svg+xml;charset=utf-8" }));
  try {
    const h = new Image();
    await new Promise((d, m) => {
      h.onload = () => d(), h.onerror = () => m(new Error("图片渲染失败")), h.src = f;
    });
    const u = document.createElement("canvas");
    u.width = l, u.height = c;
    const g = u.getContext("2d");
    if (!g) throw new Error("浏览器不支持 Canvas 2D");
    (i === "jpeg" || s.background) && (g.fillStyle = s.background ?? "#ffffff", g.fillRect(0, 0, l, c)), g.drawImage(h, 0, 0, l, c);
    const p = `image/${i}`, y = await new Promise(
      (d, m) => u.toBlob(
        (S) => S ? d(S) : m(new Error("图片编码失败")),
        p,
        e
      )
    );
    if (y.type !== p)
      throw new Error(`当前浏览器不支持 ${i.toUpperCase()} 编码，请选择 PNG 或 SVG`);
    return y;
  } finally {
    URL.revokeObjectURL(f);
  }
}
async function le(n, s = {}) {
  if (typeof document > "u") throw new Error("下载需要浏览器环境");
  const i = await _t(n, s), o = URL.createObjectURL(i), e = document.createElement("a"), t = (s.filename ?? "fishbone").replace(/[<>:"/\\|?*\u0000-\u001f]/g, "-").replace(/\.(png|jpe?g|webp|svg)$/i, "") || "fishbone";
  e.href = o, e.download = `${t}.${s.format ?? "png"}`, document.body.append(e), e.click(), e.remove(), setTimeout(() => URL.revokeObjectURL(o), 1e3);
}
const Wt = { x: 0, y: 0 };
function Le(n, s) {
  const i = Ft(null), o = ne({ ...Wt, scale: 1 }), e = Ft(!1);
  function t(f) {
    const { x: h, y: u, scale: g } = o.value;
    f.x === h && f.y === u && f.scale === g || (o.value = f, s({ ...f }));
  }
  function a(f, h, u) {
    const g = Math.min(4, Math.max(0.5, u)), p = g / o.value.scale;
    t({
      x: h.x - (f.x - o.value.x) * p,
      y: h.y - (f.y - o.value.y) * p,
      scale: g
    });
  }
  function r(f) {
    n.value && Number.isFinite(f) && a(Wt, Wt, f);
  }
  function l() {
    t({ ...Wt, scale: 1 });
  }
  function c(f) {
    const h = /* @__PURE__ */ new Map();
    function u(w) {
      const H = f.getBoundingClientRect();
      return {
        x: w.clientX - H.left - H.width / 2,
        y: w.clientY - H.top - H.height / 2
      };
    }
    function g() {
      const [w, H] = h.values();
      return H ? {
        x: (w.x + H.x) / 2,
        y: (w.y + H.y) / 2,
        distance: Math.hypot(w.x - H.x, w.y - H.y)
      } : { ...w, distance: 0 };
    }
    function p(w) {
      if (!(w.button !== 0 || h.size >= 2)) {
        w.preventDefault(), h.set(w.pointerId, u(w)), e.value = !0;
        try {
          f.setPointerCapture(w.pointerId);
        } catch {
        }
      }
    }
    function y(w) {
      h.delete(w) && (e.value = h.size > 0, f.hasPointerCapture?.(w) && f.releasePointerCapture(w));
    }
    function d(w) {
      y(w.pointerId);
    }
    function m(w) {
      f.hasPointerCapture?.(w.pointerId) || d(w);
    }
    function S(w) {
      if (!h.has(w.pointerId)) return;
      if (w.pointerType === "mouse" && !(w.buttons & 1)) return d(w);
      const H = g();
      h.set(w.pointerId, u(w));
      const N = g(), R = H.distance ? N.distance / H.distance : 1;
      a(H, N, o.value.scale * R);
    }
    function C(w) {
      if (!w.deltaX && !w.deltaY) return;
      w.preventDefault();
      const H = w.deltaMode === 1 ? 16 : w.deltaMode === 2 ? f.clientHeight : 1;
      if (w.shiftKey || Math.abs(w.deltaX) > Math.abs(w.deltaY))
        t({
          ...o.value,
          x: o.value.x - (w.deltaX || w.deltaY) * H,
          y: o.value.y - (w.shiftKey ? 0 : w.deltaY * H)
        });
      else {
        const N = u(w);
        a(N, N, o.value.scale * 1.15 ** (-w.deltaY * H / 100));
      }
    }
    const v = new AbortController(), L = { signal: v.signal };
    return f.addEventListener("pointerdown", p, L), f.addEventListener("pointermove", S, L), f.addEventListener("pointerup", d, L), f.addEventListener("pointercancel", d, L), f.addEventListener("pointerleave", m, L), f.addEventListener("lostpointercapture", d, L), f.addEventListener("wheel", C, { ...L, passive: !1 }), f.addEventListener("dblclick", l, L), () => {
      v.abort();
      for (const w of h.keys()) y(w);
    };
  }
  return Tt([i, n], ([f, h], u, g) => {
    h || l(), f && h && g(c(f));
  }), { viewport: i, view: o, dragging: e, zoomTo: r, resetView: l };
}
const Ae = {
  key: 0,
  role: "alert",
  style: { padding: "24px", color: "#b42318" }
}, Fe = ["innerHTML"], Te = /* @__PURE__ */ ie({
  __name: "FishboneDiagram",
  props: {
    data: {},
    preset: { default: "ocean" },
    theme: { default: () => ({}) },
    interactive: { type: Boolean, default: !0 }
  },
  emits: ["error", "exported", "view-change"],
  setup(n, { expose: s, emit: i }) {
    const o = n, e = i, t = Gt(() => {
      try {
        const y = He(o.data, o.preset, o.theme), d = o.theme.background ?? Pt[o.preset].background;
        return { svg: y, background: d === "none" || d === "transparent" ? void 0 : d, error: null };
      } catch (y) {
        return { svg: "", error: y instanceof Error ? y : new Error(String(y)) };
      }
    });
    Tt(
      () => t.value.error,
      (y) => {
        y && e("error", y);
      },
      { immediate: !0 }
    );
    const a = Gt(() => o.interactive && !t.value.error), { viewport: r, view: l, dragging: c, resetView: f, zoomTo: h } = Le(
      a,
      (y) => e("view-change", y)
    );
    function u() {
      if (t.value.error) throw t.value.error;
      return t.value.svg;
    }
    async function g(y) {
      try {
        const d = await _t(u(), y);
        return e("exported", d), d;
      } catch (d) {
        throw e("error", d), d;
      }
    }
    async function p(y) {
      try {
        await le(u(), y);
      } catch (d) {
        throw e("error", d), d;
      }
    }
    return s({ getSvg: u, exportImage: g, download: p, resetView: f, zoomTo: h }), (y, d) => (ut(), gt("div", {
      ref_key: "viewport",
      ref: r,
      class: "fishbone-diagram",
      style: jt([
        { "min-width": "0", "min-height": "0", overflow: "hidden" },
        a.value && bt(r) ? {
          backgroundColor: t.value.background,
          cursor: bt(c) ? "grabbing" : "grab",
          touchAction: "none",
          userSelect: "none"
        } : void 0
      ])
    }, [
      t.value.error ? (ut(), gt("div", Ae, re(t.value.error.message), 1)) : (ut(), gt("div", {
        key: 1,
        class: "fishbone-canvas",
        style: jt([{ display: "flex", "align-items": "center", "justify-content": "center", width: "100%", height: "100%", "transform-origin": "center center" }, {
          transform: a.value ? `translate(${bt(l).x}px, ${bt(l).y}px) scale(${bt(l).scale})` : void 0
        }]),
        innerHTML: t.value.svg
      }, null, 12, Fe))
    ], 4));
  }
}), je = /([A-Za-z0-9_]+(?:[./-][A-Za-z0-9_]+)*|.)([)）\]】〕〉》」』｝”’，。、；：！？!?,.;:]*)/gsu;
function lt(n, s, i) {
  return n.split(/\r\n?|\n/).flatMap((o) => {
    const e = [];
    let t = "";
    const a = (r) => {
      t && ot(t + r, i) > s && (e.push(t), t = ""), t += r;
    };
    for (const r of o.matchAll(je)) {
      const l = r[0];
      if (ot(l, i) <= s) {
        a(l);
        continue;
      }
      const c = Array.from(r[1]), f = c.pop() + r[2];
      for (const h of c) a(h);
      if (ot(f, i) <= s) a(f);
      else for (const h of f) a(h);
    }
    return e.push(t), e;
  });
}
const xt = (n) => `${n.x} ${n.y}`, Kt = (n, s, i) => n > Math.min(s, i) + 0.01 && n < Math.max(s, i) - 0.01;
function Pe(n, s) {
  const { edges: i, nodes: o, regions: e, options: t } = n, a = i.map(({ points: h }) => ({
    data: h.map((u, g) => `${g ? "L" : "M"}${xt(u)}`).join(" "),
    masks: []
  }));
  if (t.edgeCrossing === "plain") return a;
  const r = [
    ...o,
    ...e.map((h) => {
      const { x: u, y: g, width: p } = h.lane ?? h;
      return { x: u, y: g, width: p, height: h.headerHeight };
    }),
    ...i.flatMap(({ label: h }) => h ? [h] : []),
    ...s
  ], l = [], c = [];
  return i.map(({ points: h }, u) => {
    const g = [];
    for (let p = 1; p < h.length; p++) {
      const y = h[p - 1], d = h[p], m = { owner: u, a: y, b: d, horizontal: y.y === d.y, hits: [] };
      if (g.push(m), m.horizontal ? y.x === d.x : y.x !== d.x) continue;
      for (const C of m.horizontal ? c : l) {
        if (C.owner === u) continue;
        const v = m.horizontal ? m : C, L = m.horizontal ? C : m;
        if (!Kt(L.a.x, v.a.x, v.b.x) || !Kt(v.a.y, L.a.y, L.b.y)) continue;
        const w = m.horizontal ? Math.abs(L.a.x - y.x) : Math.abs(v.a.y - y.y);
        m.hits.push({ distance: w, under: C });
      }
      (m.horizontal ? l : c).push(m);
    }
    return g;
  }).forEach((h, u) => {
    if (!h.some((p) => p.hits.length)) return;
    const g = [`M${xt(h[0].a)}`];
    for (const p of h)
      Ie(g, p, a, n, r), g.push(`L${xt(p.b)}`);
    a[u].data = g.join(" ");
  }), a;
}
function Ie(n, s, i, o, e) {
  const { a: t, b: a, horizontal: r, owner: l, hits: c } = s;
  if (!c.length) return;
  const f = o.edges[l].style.lineWidth, h = Math.sign(a.x - t.x), u = Math.sign(a.y - t.y), g = Math.hypot(a.x - t.x, a.y - t.y), p = (m) => ({ x: t.x + h * m, y: t.y + u * m }), y = c.reduce(
    (m, S) => Math.max(m, o.edges[S.under.owner].style.lineWidth + 2),
    Math.max(6, f + 2)
  ), d = [];
  for (const m of c.sort((S, C) => S.distance - C.distance)) {
    const S = d.at(-1);
    S && m.distance - S.at(-1).distance < y * 2 + 2 ? S.push(m) : d.push([m]);
  }
  for (const m of d) {
    const S = m[0].distance, C = m.at(-1).distance, v = Math.min(y, S - 1, g - C - 1), L = f / 2 + 1.5;
    if (m.some(({ under: R }) => v < L + o.edges[R.owner].style.lineWidth / 2))
      continue;
    const w = p(S - v), H = p(C + v), N = (C - S) / 2 + v;
    for (const R of [1, 0]) {
      const z = R ? -1 : 1, _ = w.x - u * z * v, O = w.y + h * z * v, V = Math.min(w.x, H.x, _) - L, P = Math.max(w.x, H.x, _) + L, W = Math.min(w.y, H.y, O) - L, $ = Math.max(w.y, H.y, O) + L;
      if (e.some(
        (k) => k.x < P && k.x + k.width > V && k.y < $ && k.y + k.height > W
      ))
        continue;
      const b = `A${N} ${v} ${r ? 0 : 90} 0 ${R} ${xt(H)}`;
      n.push(`L${xt(w)} ${b}`);
      for (const k of new Set(m.map((E) => E.under.owner)))
        i[k].masks.push({ data: `M${xt(w)} ${b}`, width: f + 3 });
      break;
    }
  }
}
const Jt = { width: 24, height: 24 }, Re = {
  activity: void 0,
  decision: { width: 32, height: 44 },
  start: Jt,
  end: Jt
}, Rt = 10, Dt = {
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
}, Ht = { ...ht, textColor: "#555555" }, Qe = {
  background: "#ffffff",
  fontFamily: ht.fontFamily,
  fontSize: ht.fontSize,
  activity: ht,
  decision: { ...Ht, fill: Dt.decision[1], stroke: "#7f9a70" },
  start: { ...Ht, fill: "#4d4d4d", stroke: "#4d4d4d" },
  end: { ...Ht, fill: "#67ab9f", stroke: "#b3b3b3", lineWidth: 1.5 },
  region: {
    fill: "#ffe8d0",
    stroke: ht.stroke,
    titleColor: ht.textColor,
    textColor: Ht.textColor
  },
  edge: {
    stroke: "#262626",
    textColor: ht.textColor,
    lineWidth: 1,
    dashed: !1,
    arrow: !0
  }
};
function Be(n, s) {
  const i = s.replace(/[^A-Za-z0-9_-]/g, "") || "uis-flow", o = Object.entries(Dt).map(
    ([t, [a, r, l]]) => `<linearGradient id="${i}-${t}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${a}"/><stop offset="0.5" stop-color="${r}"/><stop offset="1" stop-color="${l}"/></linearGradient>`
  ).join(""), e = `<filter id="${i}-shadow" x="-10%" y="-10%" width="125%" height="135%" color-interpolation-filters="sRGB"><feDropShadow dx="2" dy="2" stdDeviation="0.25" flood-color="#000000" flood-opacity="0.18"/></filter>`;
  return {
    defs: `<defs>${o}${e}</defs>`,
    shadow: ` filter="url(#${i}-shadow)"`,
    fill(t, a, r) {
      return r !== void 0 || n[t]?.fill !== void 0 ? a : `url(#${i}-${t})`;
    }
  };
}
const Qt = "yunlong", St = (n, s, i, o) => ({
  fill: n,
  stroke: s,
  textColor: i,
  fontFamily: o,
  fontSize: 15,
  fontWeight: 500,
  lineWidth: 1.5,
  radius: 10
}), te = {
  ocean: ["#f0f9f7", "#a3d5cb", "#246f65", "#fff7e6", "#e3bd72", "#886225", "#f1f5fa", "#94a3b8"],
  classic: ["#ffffff", "#a1a1aa", "#3f3f46", "#f4f4f5", "#71717a", "#3f3f46", "#fafafa", "#71717a"],
  forest: ["#f1f7ed", "#a6c292", "#49683d", "#faf6df", "#c4b174", "#756435", "#f5f9f0", "#89a38a"],
  sunset: ["#fff1e9", "#e9b7a0", "#99634e", "#fff5d9", "#e8c581", "#9c7937", "#fff8f3", "#b99c94"],
  midnight: ["#263d46", "#54857e", "#d7f7ed", "#4a402c", "#ae9667", "#ffe9b1", "#202c3a", "#94a3b8"]
}, Ne = Object.fromEntries(
  Object.keys(te).map((n) => {
    const s = Pt[n], i = te[n], o = n === "midnight";
    return [
      n,
      {
        background: s.background,
        fontFamily: s.fontFamily,
        fontSize: 15,
        activity: St(i[0], i[1], i[2], s.fontFamily),
        decision: St(i[3], i[4], i[5], s.fontFamily),
        start: St(
          o ? "#1c6f61" : "#148b78",
          o ? "#6cc9ad" : "#148b78",
          s.textColor,
          s.fontFamily
        ),
        end: St(
          o ? "#8393a8" : "#526477",
          o ? "#8393a8" : "#526477",
          s.textColor,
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
  ...St("#ffffff", "#2d3142", "#2d3142", '"Microsoft YaHei", sans-serif'),
  fontSize: 14,
  lineWidth: 1.2,
  radius: 6
}, Ye = {
  background: "#ffffff",
  fontFamily: yt.fontFamily,
  fontSize: yt.fontSize,
  activity: yt,
  decision: { ...yt, fill: "#f0f2f5" },
  start: { ...yt, fill: "#2d3142" },
  end: { ...yt, fill: "#2d3142" },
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
}, Ge = {
  yunlong: Qe,
  mono: Ye,
  ...Ne
};
function At(n, s) {
  if (!n || typeof n != "object" || Array.isArray(n)) throw new Error("样式必须为对象");
  const i = s === "shape" ? ["fill", "stroke", "textColor", "fontFamily"] : s === "region" ? ["fill", "stroke", "titleColor", "textColor"] : ["stroke", "textColor"], o = s === "shape" ? { fontSize: [10, 32], fontWeight: [100, 900], lineWidth: [0.5, 8], radius: [0, 40] } : s === "edge" ? { lineWidth: [0.5, 8] } : {};
  for (const [e, t] of Object.entries(n))
    if (t !== void 0)
      if (i.includes(e)) {
        if (typeof t != "string" || !t.trim() || t.length > 200)
          throw new Error(`${e} 必须是长度不超过 200 的非空字符串`);
      } else if (e in o) {
        const [a, r] = o[e];
        if (typeof t != "number" || !Number.isFinite(t) || t < a || t > r)
          throw new Error(`${e} 必须在 ${a}–${r} 之间`);
      } else if (s === "edge" && ["dashed", "arrow"].includes(e)) {
        if (typeof t != "boolean") throw new Error(`${e} 必须为布尔值`);
      } else throw new Error(`未知样式字段：${e}`);
}
function Oe(n = Qt, s = {}) {
  const i = Ge[n];
  if (!i) throw new Error(`未知流程图主题：${n}`);
  if (!s || typeof s != "object" || Array.isArray(s))
    throw new Error("theme 必须为对象");
  const o = Ze(i);
  for (const [e, t] of Object.entries(s))
    if (t !== void 0)
      if (["activity", "decision", "start", "end", "region", "edge"].includes(e))
        At(t, e === "region" ? "region" : e === "edge" ? "edge" : "shape"), Object.assign(o[e], Zt(t));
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
function Xt(n, s) {
  return s ? { ...n, ...Zt(s) } : { ...n };
}
function _e(n) {
  const s = n.trim().toLowerCase(), i = /^#([\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/.exec(s)?.[1], o = i ? (i.length <= 4 ? i.replace(/./g, "$&$&") : i).match(/../g).map((t) => parseInt(t, 16)) : /^rgba?\(/.test(s) ? s.match(/[\d.]+%?/g)?.map((t) => parseFloat(t) * (t.endsWith("%") ? 2.55 : 1)) : void 0;
  return !o || o.length < 3 ? s === "black" ? "#ffffff" : "#2d3142" : o[0] * 0.299 + o[1] * 0.587 + o[2] * 0.114 < 128 ? "#ffffff" : "#2d3142";
}
function De(n, s, i, o, e) {
  const t = n.type, a = Xt(s[t], n.style);
  if (Ut(t, e) !== "pill") return a;
  const r = n.style?.fill ?? i[t]?.fill, l = n.style?.textColor ?? i[t]?.textColor;
  if (t === "end" && o !== "mono" && o !== "yunlong") {
    const c = o === "midnight";
    if (a.stroke = n.style?.stroke ?? i.end?.stroke ?? (c ? "#8393a8" : "#b9c6d5"), r === void 0)
      return a.fill = c ? "#38485c" : "#edf1f6", a.textColor = l ?? (c ? "#dfe7f0" : "#526477"), a;
  }
  return a.textColor = l ?? _e(a.fill), a;
}
function Ze(n) {
  return JSON.parse(JSON.stringify(n));
}
const Xe = {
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
  startShape: "dot",
  endShape: "ring",
  edgeCrossing: "bridge"
};
function Ut(n, s) {
  if (n === "start") return s.startShape;
  if (n === "end") return s.endShape;
}
function Ue(n = {}) {
  if (!n || typeof n != "object" || Array.isArray(n))
    throw new Error("布局参数必须为对象");
  const s = { ...Xe, ...Zt(n) }, i = {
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
      const [t, a] = i[o];
      if (typeof e != "number" || !Number.isFinite(e) || e < t || e > a || !Number.isInteger(e))
        throw new Error(`${o} 必须是 ${t}–${a} 的整数`);
    } else if (["showTitle", "optimizeAlignment", "balanceRegions"].includes(o)) {
      if (typeof e != "boolean") throw new Error(`${o} 必须为布尔值`);
    } else if (o === "regionHeaderAlign") {
      if (e !== "left" && e !== "center" && e !== "right")
        throw new Error("regionHeaderAlign 必须为 left / center / right");
    } else if (o === "edgeCrossing") {
      if (e !== "bridge" && e !== "plain")
        throw new Error("edgeCrossing 必须为 bridge / plain");
    } else if (o === "startShape" || o === "endShape") {
      if (e !== "dot" && e !== "ring" && e !== "pill")
        throw new Error(`${o} 必须为 dot / ring / pill`);
    } else if (o === "terminalPlacement") {
      if (!["aligned", "left", "auto"].includes(String(e)))
        throw new Error("terminalPlacement 必须为 aligned / left / auto");
    } else throw new Error(`未知布局参数：${o}`);
  return s;
}
const Yt = { nodes: 200, edges: 400, regions: 30, labelLength: 120 }, Ve = ["auto", "top", "right", "bottom", "left"];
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
function qe(n) {
  if (Lt(n, "data"), n.version !== 1) throw new Error("流程图 data.version 必须为 1");
  if (kt(n.title, "title", !0), !Array.isArray(n.nodes) || n.nodes.length > Yt.nodes)
    throw new Error("nodes 必须是数组，最多 200 个节点");
  if (!Array.isArray(n.edges) || n.edges.length > Yt.edges)
    throw new Error("edges 必须是数组，最多 400 条连线");
  if (n.regions !== void 0 && (!Array.isArray(n.regions) || n.regions.length > Yt.regions))
    throw new Error("regions 必须是数组，最多 30 个区域");
  const s = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), e = /* @__PURE__ */ new Set();
  for (const t of n.regions ?? []) {
    if (Lt(t, "region"), mt(t.id, "region.id"), kt(t.label, "region.label"), kt(t.description, "region.description", !0), s.has(t.id)) throw new Error(`区域 ID 重复：${t.id}`);
    s.add(t.id), t.style !== void 0 && At(t.style, "region");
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
    t.style !== void 0 && At(t.style, "shape");
  }
  for (const t of n.edges) {
    if (Lt(t, "edge"), mt(t.source, "edge.source"), mt(t.target, "edge.target"), kt(t.label, "edge.label", !0), !i.has(t.source) || !i.has(t.target))
      throw new Error(`连线 ${t.source} → ${t.target} 引用了不存在的节点`);
    if (t.id !== void 0) {
      if (mt(t.id, "edge.id"), o.has(t.id)) throw new Error(`连线 ID 重复：${t.id}`);
      o.add(t.id);
    }
    for (const a of ["sourcePort", "targetPort"])
      if (t[a] !== void 0 && !Ve.includes(String(t[a])))
        throw new Error(`${a} 必须是 auto / top / right / bottom / left`);
    if (t.source === t.target && t.sourcePort && t.sourcePort !== "auto" && t.sourcePort === t.targetPort)
      throw new Error("自环连接需使用不同端口，或使用自动端口");
    t.style !== void 0 && At(t.style, "edge");
  }
}
const st = 12;
function Ke(n, s) {
  return n.x > s.x - st && n.x < s.x + s.width + st && n.y > s.y - st && n.y < s.y + s.height + st;
}
function Ot(n, s, i, o = 0) {
  const e = i.x - o, t = i.x + i.width + o, a = i.y - o, r = i.y + i.height + o;
  return n.x === s.x ? n.x > e && n.x < t && Math.max(n.y, s.y) > a && Math.min(n.y, s.y) < r : n.y === s.y ? n.y > a && n.y < r && Math.max(n.x, s.x) > e && Math.min(n.x, s.x) < t : !0;
}
function Je(n, s) {
  return n.x < s.x + s.width && n.x + n.width > s.x && n.y < s.y + s.height && n.y + n.height > s.y;
}
function ee(n, s) {
  const i = n.x + n.width / 2, o = n.y + n.height / 2;
  function e(a, r = 0) {
    return s === "left" ? { x: a.x - r, y: o } : s === "right" ? { x: a.x + a.width + r, y: o } : s === "top" ? { x: i, y: a.y - r } : { x: i, y: a.y + a.height + r };
  }
  const t = e(n);
  return { point: n.symbol ? e(n.symbol) : t, boundary: t, stem: e(n, 18) };
}
function to(n, s, i) {
  const o = /* @__PURE__ */ new Set([s]);
  for (const e of o)
    for (const t of n.get(e) ?? []) {
      if (t === i) return !0;
      o.add(t);
    }
  return !1;
}
function eo(n, s, i, o) {
  let e, t;
  n.node.id === s.node.id ? (e = "right", t = "bottom") : n.node.type === "start" || s.node.type === "end" ? (e = "bottom", t = "top") : n.x + n.width / 2 === s.x + s.width / 2 ? n.y > s.y && to(o, i.target, i.source) ? e = t = i.sourcePort === "left" || i.targetPort === "left" ? "left" : "right" : (e = n.y < s.y ? "bottom" : "top", t = n.y < s.y ? "top" : "bottom") : (e = n.x < s.x ? "right" : "left", t = n.x < s.x ? "left" : "right");
  const a = i.sourcePort && i.sourcePort !== "auto", r = i.targetPort && i.targetPort !== "auto";
  return a && (e = i.sourcePort), r && (t = i.targetPort), n.node.id === s.node.id && e === t && (r ? a || (e = t === "right" ? "bottom" : "right") : t = e === "right" ? "bottom" : "right"), [e, t];
}
class oo {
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
function no(n) {
  const s = [];
  for (const i of n) {
    const o = s.at(-1), e = s.at(-2);
    o && o.x === i.x && o.y === i.y || (e && o && (e.x === o.x && o.x === i.x || e.y === o.y && o.y === i.y) && s.pop(), s.push(i));
  }
  return s;
}
function io(n, s, i, o, e, t, a) {
  return oe(n, s, i, o, e, t, a, !0) ?? oe(n, s, i, o, e, t, a, !1);
}
function oe(n, s, i, o, e, t, a, r) {
  const l = new Map(n.map(($) => [$.node.id, $])), c = s.map(($) => $.lane ?? $), f = c.map(({ x: $, y: b, width: k }, E) => ({
    x: $,
    y: b,
    width: k,
    height: s[E].headerHeight
  })), h = [...n, ...i], u = /* @__PURE__ */ new Map();
  if (r)
    for (const { source: $, target: b } of o) {
      const k = u.get($) ?? [];
      k.push(b), u.set($, k);
    }
  const g = o.map(($) => {
    const b = l.get($.source), k = l.get($.target), [E, Q] = eo(b, k, $, u);
    return { edge: $, from: ee(b, E), to: ee(k, Q) };
  }), p = /* @__PURE__ */ new Set([12, e - 12]), y = /* @__PURE__ */ new Set([12, t - 12]);
  for (const { x: $ } of c.slice(1))
    p.add($ - st), p.add($ + st);
  for (const $ of h)
    p.add($.x - 18), p.add($.x + $.width + 18), p.add($.x + $.width / 2), y.add($.y - 18), y.add($.y + $.height + 18), y.add($.y + $.height / 2);
  for (const { from: $, to: b } of g)
    for (const k of [$.stem, b.stem])
      p.add(k.x), y.add(k.y);
  const d = [...p].sort(($, b) => $ - b), m = [...y].sort(($, b) => $ - b), S = new Map(d.map(($, b) => [$, b])), C = new Map(m.map(($, b) => [$, b])), v = d.length, L = m.length, w = v * L, H = new Uint8Array(w);
  for (let $ = 0; $ < L; $++)
    for (let b = 0; b < v; b++) {
      const k = { x: d[b], y: m[$] };
      h.some((E) => Ke(k, E)) && (H[$ * v + b] = 1);
    }
  const N = /* @__PURE__ */ new Map(), R = /* @__PURE__ */ new Map(), z = new Uint8Array(w);
  function _($, b) {
    const k = $.y === b.y, E = k ? $.y : $.x, Q = k ? Math.min($.x, b.x) : Math.min($.y, b.y), T = k ? Math.max($.x, b.x) : Math.max($.y, b.y);
    let B = 0;
    for (const j of c) {
      const Z = k ? j.y : j.x, Y = Z + (k ? j.height : j.width), F = Math.min(Math.abs(E - Z), Math.abs(E - Y)), X = k ? j.x : j.y, U = X + (k ? j.width : j.height), K = Math.min(T, U) - Math.max(Q, X);
      if (K <= 0) continue;
      const nt = j.y + s[0].headerHeight;
      if (k && E > j.y - st && E < nt + 8 || !k && Q < nt && F < st || !k && F < 8) return 1 / 0;
      r && F < st && (B = Math.max(B, K * (1 - F / st)));
    }
    return B;
  }
  const O = ($) => ({
    x: d[$ % v],
    y: m[Math.floor($ / v)]
  });
  function V($) {
    if (N.has($)) return N.get($);
    const b = $ % v, k = Math.floor($ / v), E = O($), Q = [
      [b - 1, k, 1],
      [b + 1, k, 1],
      [b, k - 1, 2],
      [b, k + 1, 2]
    ], T = [];
    for (const [B, j, Z] of Q) {
      if (B < 0 || j < 0 || B >= v || j >= L) continue;
      const Y = j * v + B, F = O(Y);
      H[Y] || h.some((X) => Ot(E, F, X, st)) || T.push({
        index: Y,
        direction: Z,
        border: _(E, F),
        distance: Math.abs(E.x - F.x) + Math.abs(E.y - F.y),
        key: `${Math.min($, Y)}:${Math.max($, Y)}`
      });
    }
    return N.set($, T), T;
  }
  const P = [];
  for (const { edge: $, from: b, to: k } of g) {
    const E = C.get(b.stem.y) * v + S.get(b.stem.x), Q = C.get(k.stem.y) * v + S.get(k.stem.x), T = new Float64Array(w * 3).fill(1 / 0), B = new Int32Array(w * 3).fill(-1), j = new oo(), Z = E * 3;
    T[Z] = 0, j.push({ state: Z, score: 0 });
    let Y = -1;
    for (; ; ) {
      const G = j.pop();
      if (!G) break;
      const tt = Math.floor(G.state / 3), J = G.state % 3, rt = O(tt), dt = Math.abs(rt.x - k.stem.x) + Math.abs(rt.y - k.stem.y);
      if (!(G.score > T[G.state] + dt + 1e-3)) {
        if (tt === Q) {
          Y = G.state;
          break;
        }
        for (const it of V(tt)) {
          const ft = it.index * 3 + it.direction, wt = T[G.state] + it.distance + (J && J !== it.direction ? 22 : 0) + (J === it.direction && z[tt] & 3 - J ? 60 : 0) + it.border + (R.get(it.key) ?? 0) * (it.distance * 0.7 + 14);
          if (wt < T[ft]) {
            T[ft] = wt, B[ft] = G.state;
            const vt = O(it.index);
            j.push({
              state: ft,
              score: wt + Math.abs(vt.x - k.stem.x) + Math.abs(vt.y - k.stem.y)
            });
          }
        }
      }
    }
    if (Y < 0 && r) return;
    if (Y < 0)
      throw new Error(
        `无法为 ${$.source} → ${$.target} 找到避障路径，请增大节点/区域间距或调整连接端口`
      );
    const F = [];
    let X = Y, U = 0;
    for (; X >= 0; ) {
      const G = Math.floor(X / 3), tt = X % 3;
      r && tt === U && (z[G] = z[G] | tt), U = tt, F.push(O(G));
      const J = B[X];
      if (J >= 0) {
        const rt = Math.floor(J / 3), dt = `${Math.min(G, rt)}:${Math.max(G, rt)}`;
        R.set(dt, (R.get(dt) ?? 0) + 1);
      }
      X = J;
    }
    F.reverse();
    const K = no([b.boundary, ...F, k.boundary]), nt = Xt(a.edge, $.style);
    P.push({ edge: $, points: K, style: nt });
  }
  const W = [...n, ...f];
  for (const $ of P) {
    const { edge: b } = $;
    if (!b.label) continue;
    const k = lt(b.label, 120, 12), E = ro($, k, P, W, e, t, r);
    if (!E) {
      if (r) return;
      throw new Error(
        `连线 ${b.source} → ${b.target} 标注空间不足，请缩短标注或增大布局间距`
      );
    }
    $.label = { ...E, lines: k }, W.push(E);
  }
  return P.forEach(({ points: $ }, b) => {
    const { from: k, to: E } = g[b];
    $[0] = k.point, $[$.length - 1] = E.point;
  }), P;
}
function ro(n, s, i, o, e, t, a) {
  const r = Math.max(...s.map((u) => ot(u, 12))) + 16, l = s.length * 17 + 8, c = n.points.slice(1).map((u, g) => {
    const p = n.points[g];
    return { a: p, b: u, length: Math.abs(p.x - u.x) + Math.abs(p.y - u.y) };
  }).sort((u, g) => g.length - u.length);
  function f(u, g, p, y) {
    const d = {
      x: u.x + (g.x - u.x) * p - r / 2,
      y: u.y + (g.y - u.y) * p - l / 2 + y,
      width: r,
      height: l
    };
    if (d.x >= 4 && d.y >= 4 && d.x + d.width <= e - 4 && d.y + d.height <= t - 4 && !o.some((m) => Je(d, m)))
      return d;
  }
  function h(u, g) {
    for (const p of i) {
      const { points: y, style: d } = p, m = y.at(-1);
      if (d.arrow && Ot(m, m, u, 10)) return !1;
      for (let S = 1; S < y.length; S++) {
        const C = y[S - 1], v = y[S];
        if (!(p === n && C === g) && Ot(C, v, u, 5))
          return !1;
      }
    }
    return !0;
  }
  if (a) {
    const u = c.slice(0, 6);
    for (const { a: g, b: p } of u)
      for (const y of [0.5, 0.3, 0.7, 0.15, 0.85]) {
        const d = f(g, p, y, 0);
        if (d && h(d, g)) return d;
      }
    if (s.length === 1) {
      for (const { a: g, b: p } of u)
        if (g.y === p.y)
          for (const y of [-l / 2 - 6, l / 2 + 6]) {
            const d = f(g, p, 0.5, y);
            if (d && h(d, g)) return d;
          }
    }
  }
  for (const { a: u, b: g } of c)
    for (const p of [0.5, 0.3, 0.7])
      for (const y of [0, -l - 6, l + 6]) {
        const d = f(u, g, p, y);
        if (d) return d;
      }
}
function so(n, s, i, o) {
  const { nodeWidth: e, maxNodeHeight: t } = i, a = Ut(n.type, i), r = n.type === "decision", l = a && a !== "pill" || r && o === "yunlong" ? Re[n.type] : void 0, c = n.shape === "ellipse", f = l || r ? 2 : c ? 1.6 : 1, h = l ? Rt * 2 : a ? 22 : r || c ? 28 : 32, u = l?.height ?? (a ? 44 : r ? 90 : c ? 72 : 64), g = l ? (e - l.width) / 2 - Rt * 2 : e * (r ? 0.47 : c ? 0.68 : 0.8);
  let p = s.fontSize, y = lt(n.label, g, p);
  const d = () => Math.ceil(Math.max(u, y.length * p * 1.45 * f + h));
  for (; p > 10 && (d() > t || l && y.some((C) => ot(C, p) > g)); )
    p = Math.max(10, p - 1), y = lt(n.label, g, p);
  const m = Math.max(1, Math.floor((t - h) / (p * 1.45 * f)));
  if (y.length > m) {
    y = y.slice(0, m);
    let C = y.at(-1);
    for (; C && ot(C + "…", p) > g; )
      C = Array.from(C).slice(0, -1).join("");
    y[y.length - 1] = C + "…";
  }
  const S = Math.min(t, d());
  return { symbol: l, lines: y, height: S, style: { ...s, fontSize: p } };
}
function ce(n, s) {
  const { x: i, width: o } = n.lane ?? n;
  return {
    x: s === "center" ? i + o / 2 : s === "right" ? i + o - 26 : i + 26,
    anchor: s === "center" ? "middle" : s === "right" ? "end" : "start"
  };
}
function de(n, s) {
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
function ao(n, s) {
  const i = new Set(n.map((l) => l.id)), o = new Map(n.map((l) => [l.id, 0])), e = s.filter(
    (l) => l.source !== l.target && i.has(l.source) && i.has(l.target)
  );
  for (const l of e) o.set(l.target, o.get(l.target) + 1);
  const t = (l, c) => (l.order ?? n.indexOf(l)) - (c.order ?? n.indexOf(c)), a = n.filter((l) => o.get(l.id) === 0).sort(t), r = [];
  for (; a.length; ) {
    const l = a.shift();
    r.push(l);
    for (const c of e.filter((f) => f.source === l.id))
      o.set(c.target, o.get(c.target) - 1), o.get(c.target) === 0 && (a.push(n.find((f) => f.id === c.target)), a.sort(t));
  }
  return [...r, ...n.filter((l) => !r.includes(l)).sort(t)];
}
function lo(n, s, i) {
  const o = new Map(n.flat().map((l) => [l.node.id, l])), e = new Map(n.flat().map((l) => [l, []]));
  for (const l of s) {
    const c = o.get(l.source), f = o.get(l.target);
    !c || !f || c.column === f.column || (e.get(c).push(f), e.get(f).push(c));
  }
  const t = n.filter((l) => l.length && l.length < i).map((l) => [...l].sort((c, f) => c.initialRow - f.initialRow));
  function a(l, c) {
    let f = Math.abs(c - l.initialRow) / (i * i);
    for (const h of e.get(l)) {
      const u = Math.abs(c - h.row);
      f += Math.abs(l.column - h.column) === 1 && u ? i + u : u;
    }
    return f;
  }
  function r(l) {
    const c = i - l.length;
    let f = Array(c + 1).fill(0);
    const h = l.map((p, y) => {
      let d = 0;
      const m = [], S = [];
      for (let C = 0; C <= c; C++) {
        const v = f[C] + a(p, y + C);
        (!C || v < m[C - 1]) && (d = C), S.push(d), m.push(d === C ? v : m[C - 1]);
      }
      return f = m, S;
    });
    let u = c, g = !1;
    for (let p = l.length - 1; p >= 0; p--) {
      u = h[p][u];
      const y = l[p];
      y.row !== p + u && (g = !0, y.row = p + u);
    }
    return g;
  }
  for (let l = 0; l < 4; l++) {
    let c = !1;
    for (const f of l % 2 ? [...t].reverse() : t)
      r(f) && (c = !0);
    if (!c) break;
  }
}
function fe(n, s = Qt, i = {}, o = {}) {
  qe(n);
  const e = Oe(s, i), t = Ue(o), a = n.edges.filter((x) => x.label).map((x) => {
    const A = lt(x.label, 120, 12);
    return {
      edge: x,
      height: A.length * 17.4 + 8,
      width: Math.max(...A.map((I) => ot(I, 12))) + 16
    };
  }), r = Math.max(0, ...a.map((x) => x.height)), l = Math.max(0, ...a.map((x) => x.width)), c = {
    ...t,
    nodeWidth: Math.min(t.nodeWidth, t.maxNodeWidth),
    rowGap: Math.max(t.rowGap, r + 18),
    columnGap: Math.max(t.columnGap, l + 20),
    regionGap: Math.max(t.regionGap, l - 32)
  }, f = c.terminalPlacement !== "auto", h = f ? n.nodes.find((x) => x.type === "start") : void 0, u = f ? n.nodes.find((x) => x.type === "end") : void 0, g = n.nodes.filter((x) => x !== h && x !== u), p = n.regions ?? [], y = g.filter((x) => !x.regionId), d = [
    ...y.length ? [{ region: void 0, nodes: y }] : [],
    ...p.map((x) => ({
      region: x,
      nodes: g.filter((A) => A.regionId === x.id)
    }))
  ], m = d.filter((x) => x.nodes.length).map((x) => x.nodes.length).sort((x, A) => x - A), S = m.length ? m[Math.floor((m.length - 1) / 2)] : 1, C = Math.max(
    1,
    Math.min(
      c.maxNodesPerColumn,
      c.balanceRegions ? Math.max(3, S) : c.maxNodesPerColumn
    )
  );
  let v = 0;
  const L = [], w = d.map((x) => {
    const A = ao(x.nodes, n.edges), I = Math.max(1, Math.ceil(A.length / C)), et = [];
    for (let q = 0; q < I; q++) {
      const Et = A.slice(q * C, (q + 1) * C).map((Bt, ct) => ({
        node: Bt,
        column: v,
        row: q % 2 ? C - 1 - ct : ct,
        initialRow: q % 2 ? C - 1 - ct : ct
      }));
      et.push(Et), L.push(Et), v++;
    }
    return { ...x, count: I, cells: et.flat() };
  }), H = Math.max(1, ...L.flat().map((x) => x.row + 1));
  c.optimizeAlignment && lo(L, n.edges, H);
  const N = new Map(
    n.nodes.map((x) => [
      x.id,
      so(
        x,
        De(x, e, i, s, c),
        c,
        s
      )
    ])
  ), R = (x) => N.get(x.id).height, z = Array(H).fill(64);
  for (const x of L.flat())
    z[x.row] = Math.max(z[x.row], R(x.node));
  let _ = 0;
  const O = z.map((x, A) => {
    A && (_ += c.rowGap);
    const I = _ + x / 2;
    return _ += x, I;
  }), V = p.length ? 26 : 0, P = (x) => x * c.nodeWidth + (x - 1) * c.columnGap + V * 2, W = w.length ? w.reduce((x, A) => x + P(A.count), 0) + (w.length - 1) * c.regionGap : c.nodeWidth, $ = W + c.padding * 2, b = n.title && c.showTitle ? lt(n.title, W, 18).length * 26 + 22 : 0, k = Math.max(48, r + 18), E = h ? R(h) + k : 0, Q = c.padding + b + E;
  let T = c.padding;
  const B = [], j = [], Z = de(s, e.fontSize);
  let Y = p.length ? 44 : 0;
  for (const x of w)
    if (x.region) {
      const A = P(x.count) - 52;
      Y = Math.max(
        Y,
        lt(x.region.label, A, Z.titleSize).length * Z.titleStep + (x.region.description ? lt(x.region.description, A, Z.descriptionSize).length * Z.descriptionStep : 0) + 28
      );
    }
  const F = new Map(L.flat().map((x) => [x.node.id, x]));
  let X = p.length ? 28 : 0, U = V;
  for (const { edge: x, height: A } of a) {
    const I = F.get(x.source), et = F.get(x.target);
    if (!I || !et || I.row !== et.row) continue;
    const q = A / 2 + 8, $t = O[I.row];
    X = Math.max(X, q - $t), U = Math.max(U, q - (_ - $t));
  }
  const K = Y + X, nt = K + _ + U;
  for (const x of w) {
    const A = P(x.count);
    j.push({ cells: x.cells, x: T + V }), x.region && B.push({
      region: x.region,
      x: T,
      y: Q,
      width: A,
      height: nt,
      style: Xt(e.region, x.region.style),
      titleLines: lt(x.region.label, A - 52, Z.titleSize),
      descriptionLines: x.region.description ? lt(x.region.description, A - 52, Z.descriptionSize) : [],
      headerHeight: Y,
      columns: x.count
    }), T += A + c.regionGap;
  }
  let G = B[0]?.x ?? 0;
  B.forEach((x, A) => {
    const I = B[A + 1], et = x.x + x.width, q = I ? (et + I.x) / 2 : et;
    x.lane = { x: G, y: x.y, width: q - G, height: x.height }, G = q;
  });
  const tt = Q + K, J = [];
  function rt(x, A, I, et, q) {
    const { height: $t, style: Et, lines: Bt, symbol: ct } = N.get(x.id), Nt = {
      node: x,
      x: A,
      y: I,
      width: c.nodeWidth,
      height: $t,
      style: Et,
      lines: Bt,
      row: et,
      column: q
    };
    ct && (Nt.symbol = {
      x: A + Nt.width / 2 - ct.width / 2,
      y: I + $t / 2 - ct.height / 2,
      ...ct
    }), J.push(Nt);
  }
  for (const x of j) {
    const A = x.cells[0]?.column ?? 0;
    for (const I of x.cells)
      rt(
        I.node,
        x.x + (I.column - A) * (c.nodeWidth + c.columnGap),
        tt + O[I.row] - R(I.node) / 2,
        I.row,
        I.column
      );
  }
  const dt = w.length ? Q + nt : c.padding + b + E, it = c.terminalPlacement === "left" ? c.padding + V : ($ - c.nodeWidth) / 2;
  h && rt(h, it, c.padding + b, -1, -1), u && rt(u, it, dt + k, H, -1);
  const ft = Math.max(
    180,
    dt + (u ? k + R(u) : 0) + c.padding
  ), wt = B.map((x) => {
    const { x: A, anchor: I } = ce(x, c.regionHeaderAlign), et = Math.max(
      0,
      ...x.titleLines.map((q) => ot(q, Z.titleSize)),
      ...x.descriptionLines.map((q) => ot(q, Z.descriptionSize))
    );
    return {
      x: I === "middle" ? A - et / 2 : I === "end" ? A - et : A,
      y: (x.lane ?? x).y,
      width: et,
      // A first-row top port stem ends 10px below the header.
      height: x.headerHeight - 4
    };
  }), vt = io(
    J,
    B,
    wt,
    n.edges,
    $,
    ft,
    e
  );
  return {
    width: $,
    height: ft,
    nodes: J,
    regions: B,
    edges: vt,
    theme: e,
    options: c
  };
}
function Mt(n, s, i) {
  return n.map((o, e) => `<tspan x="${s}" dy="${e ? i : 0}">${M(o)}</tspan>`).join("");
}
function co(n, s, i) {
  const { style: o, node: e, lines: t, symbol: a } = n, { x: r, y: l, width: c, height: f } = a ?? n, h = r + c / 2, u = l + f / 2, g = e.type, p = Ut(g, s), y = i && (g === "activity" || g === "decision") ? i.fill(g, o.fill, e.style?.fill) : o.fill, d = `stroke="${M(o.stroke)}" stroke-width="${o.lineWidth}"`, m = `fill="${M(y)}" ${d}${i && !p ? i.shadow : ""}`;
  let S;
  if (g === "decision")
    S = `<polygon points="${h},${l} ${r + c},${u} ${h},${l + f} ${r},${u}" ${m}/>`;
  else if (a && p === "dot")
    S = `<circle cx="${h}" cy="${u}" r="${c / 2}" ${m}/>`;
  else if (a && p === "ring") {
    const H = c / 2 - Math.max(4, o.lineWidth / 2 + 2);
    S = `<circle cx="${h}" cy="${u}" r="${c / 2}" fill="#ffffff" ${d}/><circle cx="${h}" cy="${u}" r="${H}" fill="${M(y)}"/>`;
  } else e.shape === "ellipse" ? S = `<ellipse cx="${h}" cy="${u}" rx="${c / 2}" ry="${f / 2}" ${m}/>` : S = `<rect x="${r}" y="${l}" width="${c}" height="${f}" rx="${p ? f / 2 : o.radius}" ${m}/>`;
  const C = o.fontSize * 1.45, v = a ? r + c + Rt : h, L = a ? u - Rt - t.length * C + o.fontSize : u - (t.length - 1) * o.fontSize * 0.725 + o.fontSize * 0.35, w = `<text x="${v}" y="${L}" text-anchor="${a ? "start" : "middle"}" fill="${M(o.textColor)}" font-family="${M(o.fontFamily)}" font-size="${o.fontSize}" font-weight="${o.fontWeight}">${Mt(t, v, C)}</text>`;
  return `<g data-node-id="${M(e.id)}" data-node-type="${e.type}"><title>${M(e.label)}</title>${S}${w}</g>`;
}
function fo(n, s, i) {
  const { points: o, style: e } = n, t = M(e.stroke);
  let a = "";
  if (e.arrow && o.length > 1) {
    const r = o.at(-1), l = o.at(-2), c = 7 + e.lineWidth, f = Math.sign(r.x - l.x), h = Math.sign(r.y - l.y), u = r.x - f * c, g = r.y - h * c, p = `${u + h * c * 0.45},${g - f * c * 0.45}`, y = `${u - h * c * 0.45},${g + f * c * 0.45}`, d = s ? e.lineWidth / 2 : 0, m = Math.abs(h) * c * 0.45, S = Math.abs(f) * c * 0.45;
    i.push({
      x: Math.min(r.x, u - m) - d,
      y: Math.min(r.y, g - S) - d,
      width: Math.abs(f) * c + 2 * (m + d),
      height: Math.abs(h) * c + 2 * (S + d)
    }), a = s ? `<polyline points="${p} ${r.x},${r.y} ${y}" fill="none" stroke="${t}" stroke-width="${e.lineWidth}" stroke-linejoin="round" stroke-linecap="round"/>` : `<polygon points="${r.x},${r.y} ${p} ${y}" fill="${t}"/>`;
  }
  return a;
}
function ho(n, s, i, o, e, t) {
  const { style: a } = n, r = M(a.stroke), l = a.dashed ? ` stroke-dasharray="${i ? "4 3" : "6 5"}"` : "";
  return `<g data-edge-source="${M(n.edge.source)}" data-edge-target="${M(n.edge.target)}" data-edge-index="${s}"><path d="${o}"${e} fill="none" stroke="${r}" stroke-width="${a.lineWidth}" stroke-linejoin="round" stroke-linecap="round"${l}/>${t}</g>`;
}
function uo(n, s = Qt, i = {}, o = {}, e = "uis-flow") {
  const t = fe(n, s, i, o), a = s === "yunlong", r = e.replace(/[^A-Za-z0-9_-]/g, "") || "uis-flow", l = a ? Be(i, r) : void 0, c = n.title ?? "流程图", f = a ? 400 : 600, h = de(s, t.theme.fontSize), u = [], g = t.regions.map((W, $) => {
    const { x: b, y: k, width: E, height: Q } = W.lane ?? W, { x: T, anchor: B } = ce(W, t.options.regionHeaderAlign), j = W.titleLines.length * h.titleStep, Z = j + W.descriptionLines.length * h.descriptionStep, Y = k + (W.headerHeight - Z) / 2, F = Y + h.titleStep / 2 + h.titleSize * 0.35, X = Y + j + h.descriptionStep / 2 + h.descriptionSize * 0.35, U = `<rect x="${b}" y="${k}" width="${E}" height="${W.headerHeight}" fill="${M(W.style.fill)}"/>`;
    $ && u.push(`<path d="M${b} ${k}v${Q}" stroke="${M(W.style.stroke)}"/>`);
    const K = `<text data-region-field="label" x="${T}" y="${F}" font-size="${h.titleSize}" font-weight="${f}" fill="${M(W.style.titleColor)}">${Mt(W.titleLines, T, h.titleStep)}</text>`, nt = W.descriptionLines.length ? `<text data-region-field="description" x="${T}" y="${X}" font-size="${h.descriptionSize}" fill="${M(W.style.textColor)}">${Mt(W.descriptionLines, T, h.descriptionStep)}</text>` : "";
    return `<g data-region-id="${M(W.region.id)}" text-anchor="${B}">${U}${K}${nt}</g>`;
  }).join("");
  let p = "";
  const y = t.regions[0], d = t.regions.at(-1);
  if (y && d) {
    const { x: W, y: $, height: b } = y.lane ?? y, k = d.lane ?? d, E = k.x + k.width - W, Q = M(y.style.stroke);
    p = `<g data-swimlane-pool="true">${g}<g fill="none" stroke="${Q}" stroke-width="1"><rect x="${W}" y="${$}" width="${E}" height="${b}"/><path d="M${W} ${$ + y.headerHeight}h${E}"/>${u.join("")}</g></g>`;
  }
  const m = [], S = t.edges.map((W) => fo(W, a, m)), C = Pe(t, m), v = [], L = `x="0" y="0" width="${t.width}" height="${t.height}"`, w = t.edges.map((W, $) => {
    const b = C[$];
    let k = "";
    if (b.masks.length) {
      const E = `${r}-crossing-${$}`, Q = b.masks.map(
        ({ data: T, width: B }) => `<path d="${T}" fill="none" stroke="black" stroke-width="${B}"/>`
      ).join("");
      v.push(
        `<mask id="${E}" maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse" ${L}><rect ${L} fill="white"/>${Q}</mask>`
      ), k = ` mask="url(#${E})"`;
    }
    return ho(W, $, a, b.data, k, S[$]);
  }).join(""), H = v.length ? `<defs>${v.join("")}</defs>` : "", N = t.nodes.map((W) => co(W, t.options, l)).join(""), R = t.edges.map((W, $) => {
    const { label: b } = W;
    if (!b) return "";
    const k = b.x + b.width / 2, E = a ? "" : ` stroke="${M(t.theme.region.stroke)}" stroke-width=".7"`, Q = `<rect x="${b.x}" y="${b.y}" width="${b.width}" height="${b.height}" rx="${a ? 4 : 5}" fill="${M(t.theme.background)}"${E}/>`, T = `<text x="${k}" y="${b.y + 16}" font-size="12" text-anchor="middle" fill="${M(W.style.textColor)}">${Mt(b.lines, k, 17)}</text>`;
    return `<g data-edge-label="${M(W.edge.label)}" data-edge-index="${$}">${Q}${T}</g>`;
  }).join(""), z = t.options.padding, _ = n.title && t.options.showTitle ? `<text data-flow-title="true" x="${z}" y="${z + 18}" font-size="18" font-weight="${f}" fill="${M(t.theme.region.titleColor)}">${Mt(lt(n.title, t.width - z * 2, 18), z, 26)}</text>` : "", O = a ? ` font-size="${t.theme.fontSize}" font-weight="400"` : "", V = `<rect data-background="true" width="${t.width}" height="${t.height}" fill="${M(t.theme.background)}"/>`, P = n.nodes.length ? "" : `<text x="${t.width / 2}" y="${t.height / 2}" text-anchor="middle" fill="${M(t.theme.region.textColor)}">暂无节点，请添加活动或判断</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${t.width}" height="${t.height}" viewBox="0 0 ${t.width} ${t.height}" role="img" aria-label="${M(c)}" style="display:block;max-width:100%;height:auto" font-family="${M(t.theme.fontFamily)}"${O}><title>${M(c)} — 流程图</title>${l?.defs ?? ""}${H}${V}${_}${p}${w}${N}${R}${P}</svg>`;
}
function go(n, s) {
  const i = n.closest("[data-node-id],[data-region-field],[data-edge-index],[data-flow-title]");
  if (!i) return;
  const o = i.getAttribute("data-node-id");
  if (o !== null) {
    const t = s.nodes.find((a) => a.id === o);
    return t ? {
      label: "编辑节点文字",
      text: t.label,
      element: i.querySelector("text") ?? i,
      apply: (a) => ({
        ...s,
        nodes: s.nodes.map((r) => r === t ? { ...r, label: a } : r)
      })
    } : void 0;
  }
  const e = i.getAttribute("data-region-field");
  if (e === "label" || e === "description") {
    const t = i.closest("[data-region-id]")?.getAttribute("data-region-id"), a = s.regions?.find((r) => r.id === t);
    return a ? {
      label: e === "label" ? "编辑区域名称" : "编辑区域说明",
      text: a[e] ?? "",
      element: i,
      apply: (r) => ({
        ...s,
        regions: s.regions?.map((l) => l !== a ? l : e === "label" ? { ...l, label: r } : { ...l, description: r || void 0 })
      })
    } : void 0;
  }
  if (i.hasAttribute("data-edge-index")) {
    const t = Number(i.getAttribute("data-edge-index")), a = s.edges[t];
    return a ? {
      label: "编辑连线标注",
      text: a.label ?? "",
      element: i,
      apply: (r) => ({
        ...s,
        edges: s.edges.map((l, c) => c === t ? { ...l, label: r || void 0 } : l)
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
const $o = ["data-editable"], po = {
  key: 0,
  role: "alert",
  style: { padding: "24px", color: "#b42318" }
}, yo = ["innerHTML"], mo = ["aria-label"], xo = /* @__PURE__ */ ie({
  __name: "FlowchartDiagram",
  props: {
    data: {},
    preset: { default: Qt },
    theme: { default: () => ({}) },
    options: { default: () => ({}) },
    editable: { type: Boolean }
  },
  emits: ["error", "exported", "update:data"],
  setup(n, { expose: s, emit: i }) {
    const o = n, e = i, t = `uis-flow-${he()}`, a = Gt(() => {
      try {
        return {
          svg: uo(o.data, o.preset, o.theme, o.options, t),
          error: null
        };
      } catch (d) {
        return { svg: "", error: d instanceof Error ? d : new Error(String(d)) };
      }
    });
    Tt(
      () => a.value.error,
      (d) => {
        d && e("error", d);
      },
      { immediate: !0 }
    );
    const r = Ft(null), l = Ft(""), c = ne();
    Tt(
      [() => o.editable, () => o.data, () => a.value.svg],
      () => {
        c.value = void 0;
      }
    );
    async function f(d) {
      if (!o.editable || !(d.target instanceof Element) || !(d.currentTarget instanceof HTMLElement)) return;
      const m = go(d.target, o.data);
      if (!m) return;
      const S = d.currentTarget.getBoundingClientRect(), C = m.element.getBoundingClientRect(), v = m.element.hasAttribute("data-edge-source"), L = (v ? d.clientX : C.left + C.width / 2) - S.left, w = (v ? d.clientY : C.top + C.height / 2) - S.top, H = Math.min(240, Math.max(0, S.width - 8)), N = Math.max(4, Math.min(L - H / 2, S.width - H - 4)), R = Math.max(2, Math.min(w - 26, S.height - 54));
      l.value = m.text, c.value = { label: m.label, text: m.text, apply: m.apply, left: N, top: R, width: H }, await pe(), r.value?.focus({ preventScroll: !0 }), r.value?.select();
    }
    function h() {
      const d = c.value;
      if (c.value = void 0, !d || l.value === d.text) return;
      const m = l.value.trim();
      if (m !== d.text)
        try {
          const S = d.apply(m);
          fe(S, o.preset, o.theme, o.options), e("update:data", S);
        } catch (S) {
          e("error", S instanceof Error ? S : new Error(String(S)));
        }
    }
    function u(d) {
      d.isComposing || d.keyCode === 229 || (d.key === "Escape" ? (d.preventDefault(), d.stopPropagation(), c.value = void 0) : d.key === "Enter" && !d.shiftKey && (d.preventDefault(), h()));
    }
    function g() {
      if (a.value.error) throw a.value.error;
      return a.value.svg;
    }
    async function p(d) {
      try {
        const m = await _t(g(), d);
        return e("exported", m), m;
      } catch (m) {
        throw e("error", m), m;
      }
    }
    async function y(d) {
      try {
        await le(g(), { filename: "flowchart", ...d });
      } catch (m) {
        throw e("error", m), m;
      }
    }
    return s({ getSvg: g, exportImage: p, download: y }), (d, m) => (ut(), gt("div", {
      class: "flowchart-diagram",
      style: jt(n.editable ? { position: "relative" } : void 0),
      "data-editable": n.editable || void 0
    }, [
      a.value.error ? (ut(), gt("div", po, re(a.value.error.message), 1)) : (ut(), gt("div", {
        key: 1,
        onClick: f,
        innerHTML: a.value.svg
      }, null, 8, yo)),
      c.value ? ue((ut(), gt("textarea", {
        key: 2,
        ref_key: "input",
        ref: r,
        "onUpdate:modelValue": m[0] || (m[0] = (S) => l.value = S),
        "aria-label": c.value.label,
        rows: "2",
        style: jt([{ position: "absolute", "z-index": "1", "box-sizing": "border-box", height: "52px", resize: "none", background: "#fff", color: "#182d48", border: "1px solid #1d5bd6", "border-radius": "6px", outline: "2px solid #a9c8ff", padding: "5px 8px", font: "14px/20px 'Microsoft YaHei', sans-serif", "box-shadow": "0 4px 12px #13295120" }, { left: c.value.left + "px", top: c.value.top + "px", width: c.value.width + "px" }]),
        onBlur: h,
        onKeydown: u
      }, null, 44, mo)), [
        [ge, l.value]
      ]) : $e("", !0)
    ], 12, $o));
  }
}), bo = {
  install(n) {
    n.component("FishboneDiagram", Te), n.component("FlowchartDiagram", xo);
  }
};
export {
  Yt as FLOWCHART_LIMITS,
  Te as FishboneDiagram,
  xo as FlowchartDiagram,
  pt as TREE_LIMITS,
  me as countNodes,
  bo as default,
  Xe as defaultFlowchartOptions,
  Qt as defaultFlowchartPreset,
  le as downloadSvgImage,
  _t as exportSvgImage,
  Vt as fishboneAppearanceOptions,
  Pt as fishboneThemes,
  Ge as flowchartThemes,
  ke as layoutFishbone,
  fe as layoutFlowchart,
  He as renderFishboneSvg,
  uo as renderFlowchartSvg,
  Ue as resolveFlowchartOptions,
  Oe as resolveFlowchartTheme,
  be as resolveTheme,
  qe as validateFlowchart,
  ye as validateTree
};
