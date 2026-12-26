import { ref as Ct, shallowRef as ie, watch as jt, defineComponent as re, computed as Ot, openBlock as ut, createElementBlock as gt, normalizeStyle as Tt, unref as bt, toDisplayString as se, useId as ue, withDirectives as ge, vModelText as pe, createCommentVNode as $e, nextTick as ye } from "vue";
const $t = { nodes: 500, depth: 12, labelLength: 120, headLabelLength: 500 };
function me(n) {
  let s = 0;
  const i = /* @__PURE__ */ new WeakSet(), o = (e, t, a) => {
    if (!e || typeof e != "object" || Array.isArray(e))
      throw new Error(`${a} 必须是节点对象`);
    if (i.has(e)) throw new Error(`${a} 包含循环或重复节点引用`);
    if (i.add(e), ++s > $t.nodes) throw new Error(`最多支持 ${$t.nodes} 个节点`);
    if (t > $t.depth) throw new Error(`最多支持 ${$t.depth} 层树结构`);
    const r = e;
    if (typeof r.label != "string" || !r.label.trim())
      throw new Error(`${a}.label 必须是非空字符串`);
    const l = t === 1 ? $t.headLabelLength : $t.labelLength;
    if (Array.from(r.label).length > l) throw new Error(`${a}.label 最多 ${l} 个字符`);
    if (r.id !== void 0 && typeof r.id != "string")
      throw new Error(`${a}.id 必须是字符串`);
    if (r.children !== void 0) {
      if (!Array.isArray(r.children)) throw new Error(`${a}.children 必须是数组`);
      r.children.forEach((c, d) => o(c, t + 1, `${a}.children[${d}]`));
    }
  };
  o(n, 1, "data");
}
function xe(n) {
  return 1 + (n.children ?? []).reduce((s, i) => s + xe(i), 0);
}
const ae = { min: 240, max: 960 }, qt = {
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
}, we = {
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
function be(n, s, i = 0) {
  const [o, e, t, a, r, l] = we[n], c = Math.sqrt(Math.max(1, i / (2 * t))), d = s ?? Math.min(ae.max, Math.ceil(o * c));
  return {
    width: d,
    minHeight: e,
    textWidth: t * d / o,
    textCenter: a,
    textY: r,
    textHeightRatio: l
  };
}
function le(n, s, i, o, e, t) {
  const a = t === "curved" ? 60 * e * (1 - e) : t === "jointed" ? 18 * (1 - Math.abs(2 * e - 1)) : 0;
  return { x: n + (i - n) * e + a, y: s + (o - s) * e };
}
function lt(n) {
  return { ...n, backgroundPattern: "plain", patternColor: n.spineColor };
}
const It = {
  ocean: lt({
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
  mono: lt({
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
  classic: lt({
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
  forest: lt({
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
  sunset: lt({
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
  midnight: lt({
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
  industrial: lt({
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
  print: lt({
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
  ink: lt({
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
  report: lt({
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
function Kt(n) {
  return typeof n == "string" && n.trim() !== "" && !/url\s*\(/i.test(n);
}
function ke(n = "ocean", s = {}) {
  if (typeof n != "string" || !Object.prototype.hasOwnProperty.call(It, n))
    throw new Error(`未知样式：${String(n)}`);
  if (!s || typeof s != "object" || Array.isArray(s))
    throw new Error("theme 必须为对象");
  const i = It[n], o = Object.fromEntries(
    Object.entries(s).filter(([, l]) => l !== void 0)
  ), e = { ...i, ...o };
  if (o.patternColor === void 0 && (e.patternColor = e.spineColor), !Array.isArray(e.branchColors) || !e.branchColors.length)
    throw new Error("branchColors 至少需要一种颜色");
  if (e.branchColors = [...e.branchColors], !e.branchColors.every(Kt)) throw new Error("branchColors 包含无效颜色");
  for (const l of Object.keys(
    qt
  ))
    if (!qt[l].includes(e[l]))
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
    if (!Kt(e[l])) throw new Error(`${l} 必须是非空的本地颜色字符串`);
  if (typeof e.fontFamily != "string" || !e.fontFamily.trim())
    throw new Error("fontFamily 必须是非空字符串");
  const { headWidth: t } = e, { min: a, max: r } = ae;
  if (t !== void 0 && (!Number.isFinite(t) || t < a || t > r))
    throw new Error(`headWidth 必须是 ${a}–${r} 之间的有限数值`);
  for (const l of ["fontSize", "lineWidth", "nodeRadius"])
    if (!Number.isFinite(e[l]) || e[l] < (l === "nodeRadius" ? 0 : 0.1))
      throw new Error(`${l} 必须是有效正数`);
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
function Ht(n, s, i) {
  const o = [];
  let e = "";
  for (const t of n)
    t === `
` || e && it(e + t, i) > s ? (o.push(e), e = t === `
` ? "" : t) : e += t;
  return o.push(e), o;
}
function Se(n, s = "ocean", i = {}) {
  me(n);
  const o = ke(s, i), { fontSize: e } = o, t = e * 1.4, a = (n.children ?? []).map((M, I) => {
    const G = [];
    let U = 0, T = 0;
    const A = (p, x, k, W) => {
      const Q = Ht(p.label, 210, e), R = G.length;
      G.push({ node: p, depth: x, parent: k, path: W, text: Q, offset: U }), U += Q.length * t + 20, T = Math.max(T, x), p.children?.forEach((B, N) => A(B, x + 1, R, [...W, N]));
    };
    return M.children?.forEach((p, x) => A(p, 0, -1, [x])), { node: M, index: I, rows: G, span: Math.max(145, U + 60), width: 400 + T * 20 };
  }), r = Math.max(145, ...a.filter((M) => M.index % 2 === 0).map((M) => M.span)), l = Math.max(
    145,
    ...a.filter((M) => M.index % 2 === 1).map((M) => M.span)
  ), c = e + 1, d = Math.max(
    78,
    ...a.map((M) => Ht(M.node.label, 230, c).length * c * 1.4 + 48)
  ), h = e + 3, u = Math.max(
    ...n.label.split(`
`).map((M) => it(M, h))
  ), f = be(o.headStyle, o.headWidth, u), $ = Ht(n.label, f.textWidth, h), b = Math.max(
    f.minHeight,
    ($.length * h * 1.4 + 12) / f.textHeightRatio
  ), g = Math.max(d + r, b / 2 + 20), y = Math.max(g + l + d, g + b / 2 + 20), S = [];
  for (let M = 0; M < Math.ceil(a.length / 2); M++)
    S.push(Math.max(a[M * 2]?.width ?? 0, a[M * 2 + 1]?.width ?? 0));
  const v = Math.max(850, S.reduce((M, I) => M + I, 0) + f.width + 130), z = v - f.width - 16, F = o.lineWidth * 0.65, w = [], H = [], C = [], L = (M, I, G, U, T, A, p = "connector", x) => w.push({ x1: M, y1: I, x2: G, y2: U, color: T, width: A, opacity: 1, kind: p, node: x });
  L(
    74,
    g,
    z + f.width * 0.22,
    g,
    o.spineColor,
    o.lineWidth + 1,
    "spine"
  );
  for (const M of a) {
    const I = Math.floor(M.index / 2), G = 100 + S.slice(0, I).reduce((j, tt) => j + tt, 0), U = S[I], T = M.index % 2 === 0 ? -1 : 1, A = T === -1 ? r : l, p = G + U - 18, x = p - 135, k = g + T * A, W = o.branchColors[M.index % o.branchColors.length], Q = { path: [M.index], role: "category" };
    L(p, g, x, k, W, o.lineWidth, "bone", Q);
    const R = Ht(M.node.label, 230, c), B = R.length * c * 1.4 + 32, N = T === -1 ? k - B - 8 : k + 8, D = Math.max(110, Math.min(294, it(M.node.label, c) + 64));
    C.push({
      kind: "category",
      direction: T,
      x: x - D / 2,
      y: N,
      width: D,
      height: B,
      fill: o.background,
      stroke: W,
      radius: o.nodeRadius,
      node: Q
    }), H.push({
      x,
      y: N + c + 16 + (o.categoryStyle === "fin" ? T * 6 : 0),
      lines: R,
      color: W,
      size: c,
      weight: 600,
      anchor: "middle",
      node: Q
    });
    const _ = T === -1 ? k + 26 : g + 30, Z = M.rows.map((j) => ({
      x: G + j.depth * 20,
      y: _ + j.offset
    }));
    M.rows.forEach((j, tt) => {
      const V = Z[tt], J = V.y + j.text.length * t + 3, O = { path: [M.index, ...j.path], role: "cause" };
      if (H.push({
        x: V.x + 5,
        y: V.y + e,
        lines: j.text,
        color: j.depth === 0 ? o.textColor : o.mutedColor,
        size: e,
        weight: 500,
        anchor: "start",
        node: O
      }), j.parent === -1) {
        const et = le(
          p,
          g,
          x,
          k,
          Math.abs(J - g) / A,
          o.boneStyle
        ), K = Math.max(...j.text.map((rt) => it(rt, e)));
        o.causeStyle === "card" && C.push({
          kind: "cause",
          x: V.x - 2,
          y: V.y - 6,
          width: K + 18,
          height: j.text.length * t + 12,
          fill: o.background,
          stroke: W,
          radius: Math.min(o.nodeRadius, 8),
          node: O
        }), L(
          o.causeStyle === "card" ? V.x + K + 16 : V.x,
          J,
          et.x,
          J,
          W,
          F,
          "cause",
          O
        );
      } else {
        const et = Z[j.parent], K = M.rows[j.parent], rt = et.y + K.text.length * t + 3, st = V.x - 10;
        L(st, rt, st, J, W, F, "connector", O), L(
          st,
          J,
          V.x + Math.max(...j.text.map((ot) => it(ot, e))) + 8,
          J,
          W,
          F,
          "connector",
          O
        );
      }
    });
  }
  return C.push({
    kind: "head",
    x: z,
    y: g - b / 2,
    width: f.width,
    height: b,
    fill: o.headBackground,
    stroke: o.spineColor,
    radius: o.headStyle === "label" ? o.nodeRadius : o.nodeRadius + 4,
    node: { path: [], role: "head" }
  }), H.push({
    x: z + f.width * f.textCenter,
    y: g + b * (f.textY - 0.5) - ($.length - 1) * h * 0.7 + h * 0.3,
    lines: $,
    color: o.headTextColor,
    size: h,
    weight: 600,
    anchor: "middle",
    node: { path: [], role: "head" }
  }), { width: v, height: y, lines: w, labels: H, boxes: C, theme: o };
}
function E(n) {
  return n.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").replace(
    /[&<>"']/g,
    (s) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[s]
  );
}
const vt = (n) => n ? ` data-node-path="${n.path.join(".")}" data-node-role="${n.role}"` : "", X = (n, s = "") => `<path d="${n}" ${s}/>`, Rt = (n, s, i, o = "") => `<circle cx="${n}" cy="${s}" r="${i}" ${o}/>`, Et = (n, s = n.radius) => `<rect x="${n.x}" y="${n.y}" width="${n.width}" height="${n.height}" rx="${s}"/>`;
function Me(n, s) {
  const { x: i, y: o, width: e, height: t } = n, a = s.theme, r = (f, $) => `${i + e * f} ${o + t * $}`, l = a.headStyle, c = !["rounded", "label"].includes(l), d = `data-part="head" data-style="${l}" fill="${E(n.fill)}" stroke="${E(c ? a.headTextColor : n.stroke)}" stroke-opacity="${c ? 0.4 : 1}" stroke-width="${c ? Math.max(1, a.lineWidth * 0.65) : a.lineWidth}" stroke-linejoin="round"`;
  let h = "", u = "";
  if (l === "fish" ? u = `M${r(0.11, 0.12)} C${r(0.23, 0.035)} ${r(0.65, 0.12)} ${r(0.9, 0.36)} Q${r(0.975, 0.44)} ${r(0.985, 0.52)} C${r(0.76, 0.72)} ${r(0.38, 0.955)} ${r(0.13, 0.92)} Q${r(0.045, 0.91)} ${r(0.065, 0.8)} C${r(0.13, 0.61)} ${r(0.13, 0.4)} ${r(0.065, 0.23)} Q${r(0.045, 0.16)} ${r(0.11, 0.12)} Z` : l === "slim" ? u = `M${r(0.075, 0.5)} C${r(0.075, 0.25)} ${r(0.29, 0.12)} ${r(0.56, 0.13)} C${r(0.8, 0.14)} ${r(0.965, 0.32)} ${r(0.98, 0.5)} C${r(0.965, 0.68)} ${r(0.8, 0.86)} ${r(0.56, 0.87)} C${r(0.29, 0.88)} ${r(0.075, 0.75)} ${r(0.075, 0.5)} Z` : l === "shark" ? u = `M${r(0.085, 0.085)} C${r(0.31, 0.025)} ${r(0.76, 0.12)} ${r(0.98, 0.43)} L${r(0.74, 0.5)} Q${r(0.83, 0.58)} ${r(0.935, 0.61)} C${r(0.745, 0.845)} ${r(0.43, 0.96)} ${r(0.095, 0.935)} Q${r(0.17, 0.5)} ${r(0.085, 0.085)} Z` : l === "roundfish" ? u = `M${r(0.13, 0.045)} C${r(0.37, 0.065)} ${r(0.745, 0.21)} ${r(0.955, 0.42)} Q${r(1, 0.5)} ${r(0.955, 0.58)} C${r(0.745, 0.79)} ${r(0.37, 0.935)} ${r(0.13, 0.955)} Q${r(0.055, 0.96)} ${r(0.055, 0.865)} L${r(0.055, 0.135)} Q${r(0.055, 0.04)} ${r(0.13, 0.045)} Z` : l === "carp" ? u = `M${r(0.075, 0.5)} C${r(0.075, 0.225)} ${r(0.225, 0.055)} ${r(0.44, 0.055)} C${r(0.67, 0.055)} ${r(0.88, 0.29)} ${r(0.975, 0.455)} Q${r(1, 0.5)} ${r(0.975, 0.545)} C${r(0.88, 0.71)} ${r(0.67, 0.945)} ${r(0.44, 0.945)} C${r(0.225, 0.945)} ${r(0.075, 0.775)} ${r(0.075, 0.5)} Z` : l === "sunfish" ? u = `M${r(0.1, 0.055)} C${r(0.43, 0.015)} ${r(0.76, 0.16)} ${r(0.98, 0.395)} L${r(0.65, 0.505)} Q${r(0.76, 0.6)} ${r(0.915, 0.65)} C${r(0.73, 0.865)} ${r(0.45, 0.98)} ${r(0.105, 0.945)} Q${r(0.2, 0.5)} ${r(0.1, 0.055)} Z` : l === "triangle" ? u = `M${r(0.12, 0.06)} L${r(0.965, 0.465)} Q${r(1, 0.5)} ${r(0.965, 0.535)} L${r(0.12, 0.94)} Q${r(0.075, 0.965)} ${r(0.075, 0.91)} L${r(0.075, 0.09)} Q${r(0.075, 0.035)} ${r(0.12, 0.06)} Z` : l === "rounded" ? h = Et(n, Math.min(t / 2, 38)) : h = Et(n), c) {
    let f = "";
    const $ = l === "shark" || l === "sunfish";
    if (l === "fish" || l === "slim" || $ || l === "carp") {
      const b = i + e * ($ ? 0.4 : l === "slim" ? 0.84 : 0.67), g = o + t * (l === "slim" ? 0.32 : 0.25);
      f += Rt(
        b,
        g,
        l === "slim" ? 3.2 : 4,
        `data-feature="eye" fill="${E(a.headTextColor)}" stroke="none" opacity=".75"`
      );
    }
    ["triangle", "roundfish"].includes(l) || (f += X(
      `M${r(0.15, 0.3)} C${r(0.12, 0.41)} ${r(0.12, 0.59)} ${r(0.15, 0.7)}`,
      `data-feature="gill" fill="none" stroke="${E(a.headTextColor)}" stroke-width="1.2" stroke-opacity=".27" stroke-linecap="round"`
    )), l === "slim" && (f += X(
      `M${r(0.915, 0.58)} Q${r(0.946, 0.59)} ${r(0.97, 0.55)}`,
      `data-feature="mouth" fill="none" stroke="${E(a.headTextColor)}" stroke-width="1" stroke-opacity=".5" stroke-linecap="round"`
    )), h = X(u, `data-feature="silhouette"${$ ? ' data-mouth="notch"' : ""}`) + f;
  }
  return `<g ${d}${vt(n.node)}>${h}</g>`;
}
function Ce(n, s) {
  const { theme: i } = s, o = n.x1, e = n.y1;
  let t = "";
  if (i.tailStyle === "fork")
    t = X(
      `M${o} ${e - 7} C${o - 18} ${e - 17} ${o - 40} ${e - 34} 15 ${e - 34} Q23 ${e - 13} 35 ${e} Q23 ${e + 13} 15 ${e + 34} C${o - 40} ${e + 34} ${o - 18} ${e + 17} ${o} ${e + 7} Z`
    ), t += X(
      `M${o - 4} ${e - 3} L26 ${e - 26} M${o - 4} ${e + 3} L26 ${e + 26}`,
      'fill="none" opacity=".35"'
    );
  else if (i.tailStyle === "fan") {
    t = X(
      `M${o} ${e - 6} Q45 ${e - 20} 23 ${e - 35} Q5 ${e} 23 ${e + 35} Q45 ${e + 20} ${o} ${e + 6} Z`
    );
    for (const a of [-23, -11, 0, 11, 23])
      t += X(`M${o - 3} ${e} L21 ${e + a}`, 'fill="none" opacity=".3"');
  } else i.tailStyle === "crescent" ? (t = X(
    `M${o} ${e - 6} Q40 ${e - 10} 15 ${e - 38} Q32 ${e} 15 ${e + 38} Q40 ${e + 10} ${o} ${e + 6} Z`
  ), t += X(`M${o - 6} ${e} H37`, 'fill="none" opacity=".3"')) : t = X(`M28 ${e - 18} L${o} ${e} L28 ${e + 18}`, 'fill="none"');
  return `<g data-part="tail" data-style="${i.tailStyle}" fill="${E(i.headBackground)}" stroke="${E(i.spineColor)}" stroke-width="${i.lineWidth}" stroke-linecap="round" stroke-linejoin="round">${t}</g>`;
}
function ve(n, s) {
  const { x1: i, x2: o, y1: e } = n, { theme: t } = s, a = o - i, r = Math.max(4, t.lineWidth * 2.2);
  let l = "";
  if (t.spineStyle === "tapered")
    l = X(
      `M${i} ${e} C${i + a * 0.25} ${e - r} ${o - a * 0.2} ${e - r} ${o} ${e - 2} L${o} ${e + 2} C${o - a * 0.2} ${e + r} ${i + a * 0.25} ${e + r} ${i} ${e} Z`,
      `fill="${E(t.spineColor)}" stroke="none" opacity=".85"`
    ), l += X(
      `M${i + 20} ${e} H${o}`,
      `fill="none" stroke-width="${Math.max(0.6, t.lineWidth * 0.4)}"`
    );
  else if (t.spineStyle === "vertebrae") {
    l = X(`M${i} ${e} H${o}`, `stroke-width="${t.lineWidth}"`);
    const c = Math.min(80, Math.floor(a / 27)), d = a / Math.max(1, c);
    for (let h = 1; h < c; h++) {
      const u = i + d * h, f = Math.min(6, d * 0.22);
      l += X(
        `M${u - f} ${e - r} Q${u} ${e - r - 2} ${u + f} ${e - r} Q${u + f - 2} ${e} ${u + f} ${e + r} Q${u} ${e + r + 2} ${u - f} ${e + r} Q${u - f + 2} ${e} ${u - f} ${e - r} Z`,
        `fill="${E(t.headBackground)}" stroke-width="${t.lineWidth * 0.65}"`
      );
    }
  } else t.spineStyle === "double" ? l = X(
    `M${i} ${e} Q${i} ${e - r} ${i + 10} ${e - r} H${o} M${i} ${e} Q${i} ${e + r} ${i + 10} ${e + r} H${o}`,
    `fill="none" stroke-width="${t.lineWidth * 0.8}"`
  ) : l = `<line x1="${i}" y1="${e}" x2="${o}" y2="${e}" stroke-width="${n.width}"/>`;
  return `<g data-part="spine" data-style="${t.spineStyle}" stroke="${E(t.spineColor)}" stroke-linecap="round" fill="none">${l}</g>`;
}
function Ee(n, s) {
  const { x1: i, y1: o, x2: e, y2: t, width: a } = n, { theme: r } = s, l = le(i, o, e, t, 0.5, r.boneStyle);
  let c = "";
  if (r.boneStyle === "curved")
    c = X(
      `M${i} ${o} Q${(i + e) / 2 + 30} ${(o + t) / 2} ${e} ${t}`,
      `fill="none" stroke-width="${a}"`
    );
  else if (r.boneStyle === "tapered") {
    const d = Math.hypot(e - i, t - o), h = Math.max(2.5, a * 1.5), u = -(t - o) / d * h, f = (e - i) / d * h;
    c = X(
      `M${i + u} ${o + f} Q${(i + e) / 2 + u * 0.45} ${(o + t) / 2 + f * 0.45} ${e} ${t} Q${(i + e) / 2 - u * 0.45} ${(o + t) / 2 - f * 0.45} ${i - u} ${o - f} Z`,
      `fill="${E(n.color)}" stroke="none" opacity=".8"`
    );
  } else r.boneStyle === "jointed" ? (c = X(
    `M${i} ${o} L${l.x} ${l.y} L${e} ${t}`,
    `fill="none" stroke-width="${a}"`
  ), c += Rt(
    l.x,
    l.y,
    Math.max(3, a * 1.6),
    `fill="${E(r.background)}" stroke-width="${a * 0.8}"`
  )) : c = `<line x1="${i}" y1="${o}" x2="${e}" y2="${t}" stroke-width="${a}"/>`;
  return r.boneStyle !== "straight" && (c += Rt(
    i,
    o,
    Math.max(3, a * 1.7),
    `fill="${E(r.background)}" stroke-width="${a * 0.8}"`
  )), `<g data-part="bone" data-style="${r.boneStyle}" stroke="${E(n.color)}" stroke-linecap="round" stroke-linejoin="round"${vt(n.node)}>${c}</g>`;
}
function ze(n, s) {
  const { x: i, y: o, width: e, height: t } = n, { theme: a } = s;
  let r = "", l = n.fill;
  if (a.categoryStyle === "fin") {
    const d = i + e * 0.5;
    r = n.direction === -1 ? X(
      `M${i + 18} ${o} H${i + e - 18} Q${i + e} ${o} ${i + e} ${o + 14} V${o + t - 24} Q${i + e} ${o + t - 12} ${i + e - 14} ${o + t - 12} H${d + 18} L${d} ${o + t} L${d - 18} ${o + t - 12} H${i + 14} Q${i} ${o + t - 12} ${i} ${o + t - 24} V${o + 14} Q${i} ${o} ${i + 18} ${o} Z`
    ) : X(
      `M${d} ${o} L${d + 18} ${o + 12} H${i + e - 14} Q${i + e} ${o + 12} ${i + e} ${o + 24} V${o + t - 14} Q${i + e} ${o + t} ${i + e - 18} ${o + t} H${i + 18} Q${i} ${o + t} ${i} ${o + t - 14} V${o + 24} Q${i} ${o + 12} ${i + 14} ${o + 12} H${d - 18} Z`
    );
  } else a.categoryStyle === "pill" ? r = Et(n, Math.min(t / 2, 28)) : a.categoryStyle === "ribbon" ? r = X(
    `M${i} ${o} H${i + e} L${i + e - 12} ${o + t / 2} L${i + e} ${o + t} H${i} L${i + 12} ${o + t / 2} Z`
  ) : r = Et(n);
  const c = a.categoryStyle === "outline" ? "" : `<g fill="${E(n.stroke)}" fill-opacity=".1" stroke="none">${r}</g>`;
  return `<g data-part="category" data-style="${a.categoryStyle}" fill="${E(l)}" stroke="${E(n.stroke)}" stroke-width="${a.lineWidth * 0.75}" stroke-linejoin="round"${vt(n.node)}>${r}${c}</g>`;
}
function We(n) {
  const s = n.lines.find((t) => t.kind === "spine"), i = n.lines.filter((t) => t.kind === "bone").map((t) => Ee(t, n)).join(""), o = n.lines.filter((t) => t.kind === "cause" || t.kind === "connector").map((t) => {
    const a = `<line x1="${t.x1}" y1="${t.y1}" x2="${t.x2}" y2="${t.y2}" stroke="${E(t.color)}" stroke-width="${t.width}" opacity="${t.opacity}" stroke-linecap="round"/>`, r = t.kind === "cause" && n.theme.causeStyle === "dot" ? Rt(t.x1, t.y1, 2.4, `fill="${E(t.color)}"`) : "";
    return `<g data-part="${t.kind}"${t.kind === "cause" ? ` data-style="${n.theme.causeStyle}"` : ""}${vt(t.node)}>${a}${r}</g>`;
  }).join(""), e = n.boxes.map(
    (t) => t.kind === "head" ? Me(t, n) : t.kind === "category" ? ze(t, n) : `<g data-part="cause-card" fill="${E(t.fill)}" stroke="${E(t.stroke)}" stroke-opacity=".4" stroke-width=".8"${vt(t.node)}>${Et(t)}</g>`
  ).join("");
  return `${Ce(s, n)}${i}${ve(s, n)}${o}${e}`;
}
function He({ width: n, height: s, theme: i }) {
  const { backgroundPattern: o, patternColor: e } = i;
  if (o === "plain") return "";
  const t = Math.max(24, Math.ceil(Math.max(n, s) / 512)), a = Math.min(t, n) / 2, r = Math.min(t, s) / 2, l = [];
  for (let d = r; d < s; d += t)
    l.push(`M${o === "dots" ? a : 0} ${d}H${n}`);
  if (o === "grid")
    for (let d = a; d < n; d += t) l.push(`M${d} 0V${s}`);
  const c = o === "dots" ? `stroke-width="2.5" stroke-opacity=".2" stroke-linecap="round" stroke-dasharray="0 ${t}"` : 'stroke-width="1" stroke-opacity=".1"';
  return `<path data-background-pattern="${o}" d="${l.join("")}" fill="none" stroke="${E(e)}" ${c}/>`;
}
function Le(n, s = "ocean", i = {}) {
  const o = Se(n, s, i), { width: e, height: t, theme: a } = o, r = We(o), l = o.labels.map(
    (c) => `<text x="${c.x}" y="${c.y}" fill="${E(c.color)}" font-size="${c.size}" font-weight="${c.weight}" text-anchor="${c.anchor}"${c.node ? ` data-node-path="${c.node.path.join(".")}" data-node-role="${c.node.role}"` : ""}>${c.lines.map((d, h) => `<tspan x="${c.x}" dy="${h === 0 ? 0 : c.size * 1.4}">${E(d)}</tspan>`).join("")}</text>`
  ).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${e}" height="${t}" viewBox="0 0 ${e} ${t}" role="img" aria-label="${E(n.label)}" style="display:block;max-width:100%;height:auto;max-height:100%" font-family="${E(a.fontFamily)}"><title>${E(n.label)} — 鱼骨图</title><rect data-background="true" width="${e}" height="${t}" fill="${E(a.background)}"/>${He(o)}${r}${l}</svg>`;
}
async function Dt(n, s = {}) {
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
  const d = URL.createObjectURL(new Blob([r], { type: "image/svg+xml;charset=utf-8" }));
  try {
    const h = new Image();
    await new Promise((g, y) => {
      h.onload = () => g(), h.onerror = () => y(new Error("图片渲染失败")), h.src = d;
    });
    const u = document.createElement("canvas");
    u.width = l, u.height = c;
    const f = u.getContext("2d");
    if (!f) throw new Error("浏览器不支持 Canvas 2D");
    (i === "jpeg" || s.background) && (f.fillStyle = s.background ?? "#ffffff", f.fillRect(0, 0, l, c)), f.drawImage(h, 0, 0, l, c);
    const $ = `image/${i}`, b = await new Promise(
      (g, y) => u.toBlob(
        (S) => S ? g(S) : y(new Error("图片编码失败")),
        $,
        e
      )
    );
    if (b.type !== $)
      throw new Error(`当前浏览器不支持 ${i.toUpperCase()} 编码，请选择 PNG 或 SVG`);
    return b;
  } finally {
    URL.revokeObjectURL(d);
  }
}
async function ce(n, s = {}) {
  if (typeof document > "u") throw new Error("下载需要浏览器环境");
  const i = await Dt(n, s), o = URL.createObjectURL(i), e = document.createElement("a"), t = (s.filename ?? "fishbone").replace(/[<>:"/\\|?*\u0000-\u001f]/g, "-").replace(/\.(png|jpe?g|webp|svg)$/i, "") || "fishbone";
  e.href = o, e.download = `${t}.${s.format ?? "png"}`, document.body.append(e), e.click(), e.remove(), setTimeout(() => URL.revokeObjectURL(o), 1e3);
}
const Lt = { x: 0, y: 0 };
function Ae(n, s) {
  const i = Ct(null), o = ie({ ...Lt, scale: 1 }), e = Ct(!1);
  function t(d) {
    const { x: h, y: u, scale: f } = o.value;
    d.x === h && d.y === u && d.scale === f || (o.value = d, s({ ...d }));
  }
  function a(d, h, u) {
    const f = Math.min(4, Math.max(0.5, u)), $ = f / o.value.scale;
    t({
      x: h.x - (d.x - o.value.x) * $,
      y: h.y - (d.y - o.value.y) * $,
      scale: f
    });
  }
  function r(d) {
    n.value && Number.isFinite(d) && a(Lt, Lt, d);
  }
  function l() {
    t({ ...Lt, scale: 1 });
  }
  function c(d) {
    const h = /* @__PURE__ */ new Map();
    function u(w) {
      const H = d.getBoundingClientRect();
      return {
        x: w.clientX - H.left - H.width / 2,
        y: w.clientY - H.top - H.height / 2
      };
    }
    function f() {
      const [w, H] = h.values();
      return H ? {
        x: (w.x + H.x) / 2,
        y: (w.y + H.y) / 2,
        distance: Math.hypot(w.x - H.x, w.y - H.y)
      } : { ...w, distance: 0 };
    }
    function $(w) {
      if (!(w.button !== 0 || h.size >= 2)) {
        w.preventDefault(), h.set(w.pointerId, u(w)), e.value = !0;
        try {
          d.setPointerCapture(w.pointerId);
        } catch {
        }
      }
    }
    function b(w) {
      h.delete(w) && (e.value = h.size > 0, d.hasPointerCapture?.(w) && d.releasePointerCapture(w));
    }
    function g(w) {
      b(w.pointerId);
    }
    function y(w) {
      d.hasPointerCapture?.(w.pointerId) || g(w);
    }
    function S(w) {
      if (!h.has(w.pointerId)) return;
      if (w.pointerType === "mouse" && !(w.buttons & 1)) return g(w);
      const H = f();
      h.set(w.pointerId, u(w));
      const C = f(), L = H.distance ? C.distance / H.distance : 1;
      a(H, C, o.value.scale * L);
    }
    function v(w) {
      if (!w.deltaX && !w.deltaY) return;
      w.preventDefault();
      const H = w.deltaMode === 1 ? 16 : w.deltaMode === 2 ? d.clientHeight : 1;
      if (w.shiftKey || Math.abs(w.deltaX) > Math.abs(w.deltaY))
        t({
          ...o.value,
          x: o.value.x - (w.deltaX || w.deltaY) * H,
          y: o.value.y - (w.shiftKey ? 0 : w.deltaY * H)
        });
      else {
        const C = u(w);
        a(C, C, o.value.scale * 1.15 ** (-w.deltaY * H / 100));
      }
    }
    const z = new AbortController(), F = { signal: z.signal };
    return d.addEventListener("pointerdown", $, F), d.addEventListener("pointermove", S, F), d.addEventListener("pointerup", g, F), d.addEventListener("pointercancel", g, F), d.addEventListener("pointerleave", y, F), d.addEventListener("lostpointercapture", g, F), d.addEventListener("wheel", v, { ...F, passive: !1 }), d.addEventListener("dblclick", l, F), () => {
      z.abort();
      for (const w of h.keys()) b(w);
    };
  }
  return jt([i, n], ([d, h], u, f) => {
    h || l(), d && h && f(c(d));
  }), { viewport: i, view: o, dragging: e, zoomTo: r, resetView: l };
}
const Fe = {
  key: 0,
  role: "alert",
  style: { padding: "24px", color: "#b42318" }
}, Pe = ["innerHTML"], je = /* @__PURE__ */ re({
  __name: "FishboneDiagram",
  props: {
    data: {},
    preset: { default: "ocean" },
    theme: { default: () => ({}) },
    interactive: { type: Boolean, default: !0 },
    nodeClick: {}
  },
  emits: ["error", "exported", "view-change", "node-click"],
  setup(n, { expose: s, emit: i }) {
    const o = n, e = i, t = Ot(() => {
      try {
        const C = Le(o.data, o.preset, o.theme), L = o.theme.background ?? It[o.preset].background;
        return { svg: C, background: L === "none" || L === "transparent" ? void 0 : L, error: null };
      } catch (C) {
        return { svg: "", error: C instanceof Error ? C : new Error(String(C)) };
      }
    });
    jt(
      () => t.value.error,
      (C) => {
        C && e("error", C);
      },
      { immediate: !0 }
    );
    const a = Ot(() => o.interactive && !t.value.error), { viewport: r, view: l, dragging: c, resetView: d, zoomTo: h } = Ae(
      a,
      (C) => e("view-change", C)
    ), u = Ct(!1);
    let f = null;
    function $(C) {
      return C instanceof Element ? C.closest("[data-node-path]") : null;
    }
    function b(C) {
      const L = C.getAttribute("data-node-path") ?? "", M = L ? L.split(".").map(Number) : [];
      if (M.some((T) => !Number.isInteger(T) || T < 0)) return null;
      let I = o.data, G = null;
      for (const T of M)
        if (G = I ?? null, I = I?.children?.[T], !I) return null;
      const U = M.length === 0 ? "head" : M.length === 1 ? "category" : "cause";
      return {
        node: I,
        id: I.id,
        label: I.label,
        path: M,
        role: U,
        depth: M.length,
        parent: G,
        category: M.length ? o.data.children?.[M[0]] ?? null : null
      };
    }
    function g(C) {
      C.button === 0 && (f = {
        x: C.clientX,
        y: C.clientY,
        element: $(C.target),
        moved: !1
      });
    }
    function y(C) {
      f && !f.moved && Math.hypot(C.clientX - f.x, C.clientY - f.y) > 5 && (f.moved = !0), u.value = !c.value && !f && !!$(C.target);
    }
    function S() {
      const C = f;
      if (f = null, !C || C.moved || !C.element) return;
      const L = b(C.element);
      L && (e("node-click", L), o.nodeClick?.(L));
    }
    function v() {
      f = null, u.value = !1;
    }
    function z() {
      f = null, u.value = !1;
    }
    function F() {
      if (t.value.error) throw t.value.error;
      return t.value.svg;
    }
    async function w(C) {
      try {
        const L = await Dt(F(), C);
        return e("exported", L), L;
      } catch (L) {
        throw e("error", L), L;
      }
    }
    async function H(C) {
      try {
        await ce(F(), C);
      } catch (L) {
        throw e("error", L), L;
      }
    }
    return s({ getSvg: F, exportImage: w, download: H, resetView: d, zoomTo: h }), (C, L) => (ut(), gt("div", {
      ref_key: "viewport",
      ref: r,
      class: "fishbone-diagram",
      style: Tt([
        { "min-width": "0", "min-height": "0", overflow: "hidden" },
        a.value && bt(r) ? {
          backgroundColor: t.value.background,
          cursor: bt(c) ? "grabbing" : u.value ? "pointer" : "grab",
          touchAction: "none",
          userSelect: "none"
        } : u.value ? { cursor: "pointer" } : void 0
      ]),
      onPointerdown: g,
      onPointermove: y,
      onPointerup: S,
      onPointercancel: v,
      onPointerleave: z
    }, [
      t.value.error ? (ut(), gt("div", Fe, se(t.value.error.message), 1)) : (ut(), gt("div", {
        key: 1,
        class: "fishbone-canvas",
        style: Tt([{ display: "flex", "align-items": "center", "justify-content": "center", width: "100%", height: "100%", "transform-origin": "center center" }, {
          transform: a.value ? `translate(${bt(l).x}px, ${bt(l).y}px) scale(${bt(l).scale})` : void 0
        }]),
        innerHTML: t.value.svg
      }, null, 12, Pe))
    ], 36));
  }
}), Te = /([A-Za-z0-9_]+(?:[./-][A-Za-z0-9_]+)*|.)([)）\]】〕〉》」』｝”’，。、；：！？!?,.;:]*)/gsu;
function ct(n, s, i) {
  return n.split(/\r\n?|\n/).flatMap((o) => {
    const e = [];
    let t = "";
    const a = (r) => {
      t && it(t + r, i) > s && (e.push(t), t = ""), t += r;
    };
    for (const r of o.matchAll(Te)) {
      const l = r[0];
      if (it(l, i) <= s) {
        a(l);
        continue;
      }
      const c = Array.from(r[1]), d = c.pop() + r[2];
      for (const h of c) a(h);
      if (it(d, i) <= s) a(d);
      else for (const h of d) a(h);
    }
    return e.push(t), e;
  });
}
const xt = (n) => `${n.x} ${n.y}`, Jt = (n, s, i) => n > Math.min(s, i) + 0.01 && n < Math.max(s, i) - 0.01;
function Ie(n, s) {
  const { edges: i, nodes: o, regions: e, options: t } = n, a = i.map(({ points: h }) => ({
    data: h.map((u, f) => `${f ? "L" : "M"}${xt(u)}`).join(" "),
    masks: []
  }));
  if (t.edgeCrossing === "plain") return a;
  const r = [
    ...o,
    ...e.map((h) => {
      const { x: u, y: f, width: $ } = h.lane ?? h;
      return { x: u, y: f, width: $, height: h.headerHeight };
    }),
    ...i.flatMap(({ label: h }) => h ? [h] : []),
    ...s
  ], l = [], c = [];
  return i.map(({ points: h }, u) => {
    const f = [];
    for (let $ = 1; $ < h.length; $++) {
      const b = h[$ - 1], g = h[$], y = { owner: u, a: b, b: g, horizontal: b.y === g.y, hits: [] };
      if (f.push(y), y.horizontal ? b.x === g.x : b.x !== g.x) continue;
      for (const v of y.horizontal ? c : l) {
        if (v.owner === u) continue;
        const z = y.horizontal ? y : v, F = y.horizontal ? v : y;
        if (!Jt(F.a.x, z.a.x, z.b.x) || !Jt(z.a.y, F.a.y, F.b.y)) continue;
        const w = y.horizontal ? Math.abs(F.a.x - b.x) : Math.abs(z.a.y - b.y);
        y.hits.push({ distance: w, under: v });
      }
      (y.horizontal ? l : c).push(y);
    }
    return f;
  }).forEach((h, u) => {
    if (!h.some(($) => $.hits.length)) return;
    const f = [`M${xt(h[0].a)}`];
    for (const $ of h)
      Re(f, $, a, n, r), f.push(`L${xt($.b)}`);
    a[u].data = f.join(" ");
  }), a;
}
function Re(n, s, i, o, e) {
  const { a: t, b: a, horizontal: r, owner: l, hits: c } = s;
  if (!c.length) return;
  const d = o.edges[l].style.lineWidth, h = Math.sign(a.x - t.x), u = Math.sign(a.y - t.y), f = Math.hypot(a.x - t.x, a.y - t.y), $ = (y) => ({ x: t.x + h * y, y: t.y + u * y }), b = c.reduce(
    (y, S) => Math.max(y, o.edges[S.under.owner].style.lineWidth + 2),
    Math.max(6, d + 2)
  ), g = [];
  for (const y of c.sort((S, v) => S.distance - v.distance)) {
    const S = g.at(-1);
    S && y.distance - S.at(-1).distance < b * 2 + 2 ? S.push(y) : g.push([y]);
  }
  for (const y of g) {
    const S = y[0].distance, v = y.at(-1).distance, z = Math.min(b, S - 1, f - v - 1), F = d / 2 + 1.5;
    if (y.some(({ under: L }) => z < F + o.edges[L.owner].style.lineWidth / 2))
      continue;
    const w = $(S - z), H = $(v + z), C = (v - S) / 2 + z;
    for (const L of [1, 0]) {
      const M = L ? -1 : 1, I = w.x - u * M * z, G = w.y + h * M * z, U = Math.min(w.x, H.x, I) - F, T = Math.max(w.x, H.x, I) + F, A = Math.min(w.y, H.y, G) - F, p = Math.max(w.y, H.y, G) + F;
      if (e.some(
        (k) => k.x < T && k.x + k.width > U && k.y < p && k.y + k.height > A
      ))
        continue;
      const x = `A${C} ${z} ${r ? 0 : 90} 0 ${L} ${xt(H)}`;
      n.push(`L${xt(w)} ${x}`);
      for (const k of new Set(y.map((W) => W.under.owner)))
        i[k].masks.push({ data: `M${xt(w)} ${x}`, width: d + 3 });
      break;
    }
  }
}
const te = { width: 24, height: 24 }, Ne = {
  activity: void 0,
  decision: { width: 32, height: 44 },
  start: te,
  end: te
}, Nt = 10, Zt = {
  activity: ["#ffe8d0", "#fff3e6", "#fffefe"],
  decision: ["#97d077", "#b9e0a3", "#dff1d4"]
}, ht = {
  fill: Zt.activity[1],
  stroke: "#808080",
  textColor: "#333333",
  fontFamily: "Microsoft YaHei, PingFang SC, Noto Sans CJK SC, Arial, sans-serif",
  fontSize: 14,
  fontWeight: 400,
  lineWidth: 1,
  radius: 3
}, At = { ...ht, textColor: "#555555" }, Qe = {
  background: "#ffffff",
  fontFamily: ht.fontFamily,
  fontSize: ht.fontSize,
  activity: ht,
  decision: { ...At, fill: Zt.decision[1], stroke: "#7f9a70" },
  start: { ...At, fill: "#4d4d4d", stroke: "#4d4d4d" },
  end: { ...At, fill: "#67ab9f", stroke: "#b3b3b3", lineWidth: 1.5 },
  region: {
    fill: "#ffe8d0",
    stroke: ht.stroke,
    titleColor: ht.textColor,
    textColor: At.textColor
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
  const i = s.replace(/[^A-Za-z0-9_-]/g, "") || "uis-flow", o = Object.entries(Zt).map(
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
}), ee = {
  ocean: ["#f0f9f7", "#a3d5cb", "#246f65", "#fff7e6", "#e3bd72", "#886225", "#f1f5fa", "#94a3b8"],
  classic: ["#ffffff", "#a1a1aa", "#3f3f46", "#f4f4f5", "#71717a", "#3f3f46", "#fafafa", "#71717a"],
  forest: ["#f1f7ed", "#a6c292", "#49683d", "#faf6df", "#c4b174", "#756435", "#f5f9f0", "#89a38a"],
  sunset: ["#fff1e9", "#e9b7a0", "#99634e", "#fff5d9", "#e8c581", "#9c7937", "#fff8f3", "#b99c94"],
  midnight: ["#263d46", "#54857e", "#d7f7ed", "#4a402c", "#ae9667", "#ffe9b1", "#202c3a", "#94a3b8"]
}, Ye = Object.fromEntries(
  Object.keys(ee).map((n) => {
    const s = It[n], i = ee[n], o = n === "midnight";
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
}, Ge = {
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
}, Oe = {
  yunlong: Qe,
  mono: Ge,
  ...Ye
};
function Pt(n, s) {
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
function _e(n = Qt, s = {}) {
  const i = Oe[n];
  if (!i) throw new Error(`未知流程图主题：${n}`);
  if (!s || typeof s != "object" || Array.isArray(s))
    throw new Error("theme 必须为对象");
  const o = Xe(i);
  for (const [e, t] of Object.entries(s))
    if (t !== void 0)
      if (["activity", "decision", "start", "end", "region", "edge"].includes(e))
        Pt(t, e === "region" ? "region" : e === "edge" ? "edge" : "shape"), Object.assign(o[e], Xt(t));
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
function Xt(n) {
  return Object.fromEntries(Object.entries(n).filter(([, s]) => s !== void 0));
}
function Ut(n, s) {
  return s ? { ...n, ...Xt(s) } : { ...n };
}
function De(n) {
  const s = n.trim().toLowerCase(), i = /^#([\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/.exec(s)?.[1], o = i ? (i.length <= 4 ? i.replace(/./g, "$&$&") : i).match(/../g).map((t) => parseInt(t, 16)) : /^rgba?\(/.test(s) ? s.match(/[\d.]+%?/g)?.map((t) => parseFloat(t) * (t.endsWith("%") ? 2.55 : 1)) : void 0;
  return !o || o.length < 3 ? s === "black" ? "#ffffff" : "#2d3142" : o[0] * 0.299 + o[1] * 0.587 + o[2] * 0.114 < 128 ? "#ffffff" : "#2d3142";
}
function Ze(n, s, i, o, e) {
  const t = n.type, a = Ut(s[t], n.style);
  if (Vt(t, e) !== "pill") return a;
  const r = n.style?.fill ?? i[t]?.fill, l = n.style?.textColor ?? i[t]?.textColor;
  if (t === "end" && o !== "mono" && o !== "yunlong") {
    const c = o === "midnight";
    if (a.stroke = n.style?.stroke ?? i.end?.stroke ?? (c ? "#8393a8" : "#b9c6d5"), r === void 0)
      return a.fill = c ? "#38485c" : "#edf1f6", a.textColor = l ?? (c ? "#dfe7f0" : "#526477"), a;
  }
  return a.textColor = l ?? De(a.fill), a;
}
function Xe(n) {
  return JSON.parse(JSON.stringify(n));
}
const Ue = {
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
function Vt(n, s) {
  if (n === "start") return s.startShape;
  if (n === "end") return s.endShape;
}
function Ve(n = {}) {
  if (!n || typeof n != "object" || Array.isArray(n))
    throw new Error("布局参数必须为对象");
  const s = { ...Ue, ...Xt(n) }, i = {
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
const Gt = { nodes: 200, edges: 400, regions: 30, labelLength: 120 }, qe = ["auto", "top", "right", "bottom", "left"];
function Ft(n, s) {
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
function Ke(n) {
  if (Ft(n, "data"), n.version !== 1) throw new Error("流程图 data.version 必须为 1");
  if (kt(n.title, "title", !0), !Array.isArray(n.nodes) || n.nodes.length > Gt.nodes)
    throw new Error("nodes 必须是数组，最多 200 个节点");
  if (!Array.isArray(n.edges) || n.edges.length > Gt.edges)
    throw new Error("edges 必须是数组，最多 400 条连线");
  if (n.regions !== void 0 && (!Array.isArray(n.regions) || n.regions.length > Gt.regions))
    throw new Error("regions 必须是数组，最多 30 个区域");
  const s = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), e = /* @__PURE__ */ new Set();
  for (const t of n.regions ?? []) {
    if (Ft(t, "region"), mt(t.id, "region.id"), kt(t.label, "region.label"), kt(t.description, "region.description", !0), s.has(t.id)) throw new Error(`区域 ID 重复：${t.id}`);
    s.add(t.id), t.style !== void 0 && Pt(t.style, "region");
  }
  for (const t of n.nodes) {
    if (Ft(t, "node"), mt(t.id, "node.id"), kt(t.label, "node.label"), i.has(t.id)) throw new Error(`节点 ID 重复：${t.id}`);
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
    t.style !== void 0 && Pt(t.style, "shape");
  }
  for (const t of n.edges) {
    if (Ft(t, "edge"), mt(t.source, "edge.source"), mt(t.target, "edge.target"), kt(t.label, "edge.label", !0), !i.has(t.source) || !i.has(t.target))
      throw new Error(`连线 ${t.source} → ${t.target} 引用了不存在的节点`);
    if (t.id !== void 0) {
      if (mt(t.id, "edge.id"), o.has(t.id)) throw new Error(`连线 ID 重复：${t.id}`);
      o.add(t.id);
    }
    for (const a of ["sourcePort", "targetPort"])
      if (t[a] !== void 0 && !qe.includes(String(t[a])))
        throw new Error(`${a} 必须是 auto / top / right / bottom / left`);
    if (t.source === t.target && t.sourcePort && t.sourcePort !== "auto" && t.sourcePort === t.targetPort)
      throw new Error("自环连接需使用不同端口，或使用自动端口");
    t.style !== void 0 && Pt(t.style, "edge");
  }
}
const at = 12;
function Je(n, s) {
  return n.x > s.x - at && n.x < s.x + s.width + at && n.y > s.y - at && n.y < s.y + s.height + at;
}
function _t(n, s, i, o = 0) {
  const e = i.x - o, t = i.x + i.width + o, a = i.y - o, r = i.y + i.height + o;
  return n.x === s.x ? n.x > e && n.x < t && Math.max(n.y, s.y) > a && Math.min(n.y, s.y) < r : n.y === s.y ? n.y > a && n.y < r && Math.max(n.x, s.x) > e && Math.min(n.x, s.x) < t : !0;
}
function to(n, s) {
  return n.x < s.x + s.width && n.x + n.width > s.x && n.y < s.y + s.height && n.y + n.height > s.y;
}
function oe(n, s) {
  const i = n.x + n.width / 2, o = n.y + n.height / 2;
  function e(a, r = 0) {
    return s === "left" ? { x: a.x - r, y: o } : s === "right" ? { x: a.x + a.width + r, y: o } : s === "top" ? { x: i, y: a.y - r } : { x: i, y: a.y + a.height + r };
  }
  const t = e(n);
  return { point: n.symbol ? e(n.symbol) : t, boundary: t, stem: e(n, 18) };
}
function eo(n, s, i) {
  const o = /* @__PURE__ */ new Set([s]);
  for (const e of o)
    for (const t of n.get(e) ?? []) {
      if (t === i) return !0;
      o.add(t);
    }
  return !1;
}
function oo(n, s, i, o) {
  let e, t;
  n.node.id === s.node.id ? (e = "right", t = "bottom") : n.node.type === "start" || s.node.type === "end" ? (e = "bottom", t = "top") : n.x + n.width / 2 === s.x + s.width / 2 ? n.y > s.y && eo(o, i.target, i.source) ? e = t = i.sourcePort === "left" || i.targetPort === "left" ? "left" : "right" : (e = n.y < s.y ? "bottom" : "top", t = n.y < s.y ? "top" : "bottom") : (e = n.x < s.x ? "right" : "left", t = n.x < s.x ? "left" : "right");
  const a = i.sourcePort && i.sourcePort !== "auto", r = i.targetPort && i.targetPort !== "auto";
  return a && (e = i.sourcePort), r && (t = i.targetPort), n.node.id === s.node.id && e === t && (r ? a || (e = t === "right" ? "bottom" : "right") : t = e === "right" ? "bottom" : "right"), [e, t];
}
class no {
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
function io(n) {
  const s = [];
  for (const i of n) {
    const o = s.at(-1), e = s.at(-2);
    o && o.x === i.x && o.y === i.y || (e && o && (e.x === o.x && o.x === i.x || e.y === o.y && o.y === i.y) && s.pop(), s.push(i));
  }
  return s;
}
function ro(n, s, i, o, e, t, a) {
  return ne(n, s, i, o, e, t, a, !0) ?? ne(n, s, i, o, e, t, a, !1);
}
function ne(n, s, i, o, e, t, a, r) {
  const l = new Map(n.map((p) => [p.node.id, p])), c = s.map((p) => p.lane ?? p), d = c.map(({ x: p, y: x, width: k }, W) => ({
    x: p,
    y: x,
    width: k,
    height: s[W].headerHeight
  })), h = [...n, ...i], u = /* @__PURE__ */ new Map();
  if (r)
    for (const { source: p, target: x } of o) {
      const k = u.get(p) ?? [];
      k.push(x), u.set(p, k);
    }
  const f = o.map((p) => {
    const x = l.get(p.source), k = l.get(p.target), [W, Q] = oo(x, k, p, u);
    return { edge: p, from: oe(x, W), to: oe(k, Q) };
  }), $ = /* @__PURE__ */ new Set([12, e - 12]), b = /* @__PURE__ */ new Set([12, t - 12]);
  for (const { x: p } of c.slice(1))
    $.add(p - at), $.add(p + at);
  for (const p of h)
    $.add(p.x - 18), $.add(p.x + p.width + 18), $.add(p.x + p.width / 2), b.add(p.y - 18), b.add(p.y + p.height + 18), b.add(p.y + p.height / 2);
  for (const { from: p, to: x } of f)
    for (const k of [p.stem, x.stem])
      $.add(k.x), b.add(k.y);
  const g = [...$].sort((p, x) => p - x), y = [...b].sort((p, x) => p - x), S = new Map(g.map((p, x) => [p, x])), v = new Map(y.map((p, x) => [p, x])), z = g.length, F = y.length, w = z * F, H = new Uint8Array(w);
  for (let p = 0; p < F; p++)
    for (let x = 0; x < z; x++) {
      const k = { x: g[x], y: y[p] };
      h.some((W) => Je(k, W)) && (H[p * z + x] = 1);
    }
  const C = /* @__PURE__ */ new Map(), L = /* @__PURE__ */ new Map(), M = new Uint8Array(w);
  function I(p, x) {
    const k = p.y === x.y, W = k ? p.y : p.x, Q = k ? Math.min(p.x, x.x) : Math.min(p.y, x.y), R = k ? Math.max(p.x, x.x) : Math.max(p.y, x.y);
    let B = 0;
    for (const N of c) {
      const D = k ? N.y : N.x, _ = D + (k ? N.height : N.width), Z = Math.min(Math.abs(W - D), Math.abs(W - _)), j = k ? N.x : N.y, tt = j + (k ? N.width : N.height), V = Math.min(R, tt) - Math.max(Q, j);
      if (V <= 0) continue;
      const J = N.y + s[0].headerHeight;
      if (k && W > N.y - at && W < J + 8 || !k && Q < J && Z < at || !k && Z < 8) return 1 / 0;
      r && Z < at && (B = Math.max(B, V * (1 - Z / at)));
    }
    return B;
  }
  const G = (p) => ({
    x: g[p % z],
    y: y[Math.floor(p / z)]
  });
  function U(p) {
    if (C.has(p)) return C.get(p);
    const x = p % z, k = Math.floor(p / z), W = G(p), Q = [
      [x - 1, k, 1],
      [x + 1, k, 1],
      [x, k - 1, 2],
      [x, k + 1, 2]
    ], R = [];
    for (const [B, N, D] of Q) {
      if (B < 0 || N < 0 || B >= z || N >= F) continue;
      const _ = N * z + B, Z = G(_);
      H[_] || h.some((j) => _t(W, Z, j, at)) || R.push({
        index: _,
        direction: D,
        border: I(W, Z),
        distance: Math.abs(W.x - Z.x) + Math.abs(W.y - Z.y),
        key: `${Math.min(p, _)}:${Math.max(p, _)}`
      });
    }
    return C.set(p, R), R;
  }
  const T = [];
  for (const { edge: p, from: x, to: k } of f) {
    const W = v.get(x.stem.y) * z + S.get(x.stem.x), Q = v.get(k.stem.y) * z + S.get(k.stem.x), R = new Float64Array(w * 3).fill(1 / 0), B = new Int32Array(w * 3).fill(-1), N = new no(), D = W * 3;
    R[D] = 0, N.push({ state: D, score: 0 });
    let _ = -1;
    for (; ; ) {
      const O = N.pop();
      if (!O) break;
      const et = Math.floor(O.state / 3), K = O.state % 3, rt = G(et), st = Math.abs(rt.x - k.stem.x) + Math.abs(rt.y - k.stem.y);
      if (!(O.score > R[O.state] + st + 1e-3)) {
        if (et === Q) {
          _ = O.state;
          break;
        }
        for (const ot of U(et)) {
          const ft = ot.index * 3 + ot.direction, wt = R[O.state] + ot.distance + (K && K !== ot.direction ? 22 : 0) + (K === ot.direction && M[et] & 3 - K ? 60 : 0) + ot.border + (L.get(ot.key) ?? 0) * (ot.distance * 0.7 + 14);
          if (wt < R[ft]) {
            R[ft] = wt, B[ft] = O.state;
            const zt = G(ot.index);
            N.push({
              state: ft,
              score: wt + Math.abs(zt.x - k.stem.x) + Math.abs(zt.y - k.stem.y)
            });
          }
        }
      }
    }
    if (_ < 0 && r) return;
    if (_ < 0)
      throw new Error(
        `无法为 ${p.source} → ${p.target} 找到避障路径，请增大节点/区域间距或调整连接端口`
      );
    const Z = [];
    let j = _, tt = 0;
    for (; j >= 0; ) {
      const O = Math.floor(j / 3), et = j % 3;
      r && et === tt && (M[O] = M[O] | et), tt = et, Z.push(G(O));
      const K = B[j];
      if (K >= 0) {
        const rt = Math.floor(K / 3), st = `${Math.min(O, rt)}:${Math.max(O, rt)}`;
        L.set(st, (L.get(st) ?? 0) + 1);
      }
      j = K;
    }
    Z.reverse();
    const V = io([x.boundary, ...Z, k.boundary]), J = Ut(a.edge, p.style);
    T.push({ edge: p, points: V, style: J });
  }
  const A = [...n, ...d];
  for (const p of T) {
    const { edge: x } = p;
    if (!x.label) continue;
    const k = ct(x.label, 120, 12), W = so(p, k, T, A, e, t, r);
    if (!W) {
      if (r) return;
      throw new Error(
        `连线 ${x.source} → ${x.target} 标注空间不足，请缩短标注或增大布局间距`
      );
    }
    p.label = { ...W, lines: k }, A.push(W);
  }
  return T.forEach(({ points: p }, x) => {
    const { from: k, to: W } = f[x];
    p[0] = k.point, p[p.length - 1] = W.point;
  }), T;
}
function so(n, s, i, o, e, t, a) {
  const r = Math.max(...s.map((u) => it(u, 12))) + 16, l = s.length * 17 + 8, c = n.points.slice(1).map((u, f) => {
    const $ = n.points[f];
    return { a: $, b: u, length: Math.abs($.x - u.x) + Math.abs($.y - u.y) };
  }).sort((u, f) => f.length - u.length);
  function d(u, f, $, b) {
    const g = {
      x: u.x + (f.x - u.x) * $ - r / 2,
      y: u.y + (f.y - u.y) * $ - l / 2 + b,
      width: r,
      height: l
    };
    if (g.x >= 4 && g.y >= 4 && g.x + g.width <= e - 4 && g.y + g.height <= t - 4 && !o.some((y) => to(g, y)))
      return g;
  }
  function h(u, f) {
    for (const $ of i) {
      const { points: b, style: g } = $, y = b.at(-1);
      if (g.arrow && _t(y, y, u, 10)) return !1;
      for (let S = 1; S < b.length; S++) {
        const v = b[S - 1], z = b[S];
        if (!($ === n && v === f) && _t(v, z, u, 5))
          return !1;
      }
    }
    return !0;
  }
  if (a) {
    const u = c.slice(0, 6);
    for (const { a: f, b: $ } of u)
      for (const b of [0.5, 0.3, 0.7, 0.15, 0.85]) {
        const g = d(f, $, b, 0);
        if (g && h(g, f)) return g;
      }
    if (s.length === 1) {
      for (const { a: f, b: $ } of u)
        if (f.y === $.y)
          for (const b of [-l / 2 - 6, l / 2 + 6]) {
            const g = d(f, $, 0.5, b);
            if (g && h(g, f)) return g;
          }
    }
  }
  for (const { a: u, b: f } of c)
    for (const $ of [0.5, 0.3, 0.7])
      for (const b of [0, -l - 6, l + 6]) {
        const g = d(u, f, $, b);
        if (g) return g;
      }
}
function ao(n, s, i, o) {
  const { nodeWidth: e, maxNodeHeight: t } = i, a = Vt(n.type, i), r = n.type === "decision", l = a && a !== "pill" || r && o === "yunlong" ? Ne[n.type] : void 0, c = n.shape === "ellipse", d = l || r ? 2 : c ? 1.6 : 1, h = l ? Nt * 2 : a ? 22 : r || c ? 28 : 32, u = l?.height ?? (a ? 44 : r ? 90 : c ? 72 : 64), f = l ? (e - l.width) / 2 - Nt * 2 : e * (r ? 0.47 : c ? 0.68 : 0.8);
  let $ = s.fontSize, b = ct(n.label, f, $);
  const g = () => Math.ceil(Math.max(u, b.length * $ * 1.45 * d + h));
  for (; $ > 10 && (g() > t || l && b.some((v) => it(v, $) > f)); )
    $ = Math.max(10, $ - 1), b = ct(n.label, f, $);
  const y = Math.max(1, Math.floor((t - h) / ($ * 1.45 * d)));
  if (b.length > y) {
    b = b.slice(0, y);
    let v = b.at(-1);
    for (; v && it(v + "…", $) > f; )
      v = Array.from(v).slice(0, -1).join("");
    b[b.length - 1] = v + "…";
  }
  const S = Math.min(t, g());
  return { symbol: l, lines: b, height: S, style: { ...s, fontSize: $ } };
}
function de(n, s) {
  const { x: i, width: o } = n.lane ?? n;
  return {
    x: s === "center" ? i + o / 2 : s === "right" ? i + o - 26 : i + 26,
    anchor: s === "center" ? "middle" : s === "right" ? "end" : "start"
  };
}
function fe(n, s) {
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
function lo(n, s) {
  const i = new Set(n.map((l) => l.id)), o = new Map(n.map((l) => [l.id, 0])), e = s.filter(
    (l) => l.source !== l.target && i.has(l.source) && i.has(l.target)
  );
  for (const l of e) o.set(l.target, o.get(l.target) + 1);
  const t = (l, c) => (l.order ?? n.indexOf(l)) - (c.order ?? n.indexOf(c)), a = n.filter((l) => o.get(l.id) === 0).sort(t), r = [];
  for (; a.length; ) {
    const l = a.shift();
    r.push(l);
    for (const c of e.filter((d) => d.source === l.id))
      o.set(c.target, o.get(c.target) - 1), o.get(c.target) === 0 && (a.push(n.find((d) => d.id === c.target)), a.sort(t));
  }
  return [...r, ...n.filter((l) => !r.includes(l)).sort(t)];
}
function co(n, s, i) {
  const o = new Map(n.flat().map((l) => [l.node.id, l])), e = new Map(n.flat().map((l) => [l, []]));
  for (const l of s) {
    const c = o.get(l.source), d = o.get(l.target);
    !c || !d || c.column === d.column || (e.get(c).push(d), e.get(d).push(c));
  }
  const t = n.filter((l) => l.length && l.length < i).map((l) => [...l].sort((c, d) => c.initialRow - d.initialRow));
  function a(l, c) {
    let d = Math.abs(c - l.initialRow) / (i * i);
    for (const h of e.get(l)) {
      const u = Math.abs(c - h.row);
      d += Math.abs(l.column - h.column) === 1 && u ? i + u : u;
    }
    return d;
  }
  function r(l) {
    const c = i - l.length;
    let d = Array(c + 1).fill(0);
    const h = l.map(($, b) => {
      let g = 0;
      const y = [], S = [];
      for (let v = 0; v <= c; v++) {
        const z = d[v] + a($, b + v);
        (!v || z < y[v - 1]) && (g = v), S.push(g), y.push(g === v ? z : y[v - 1]);
      }
      return d = y, S;
    });
    let u = c, f = !1;
    for (let $ = l.length - 1; $ >= 0; $--) {
      u = h[$][u];
      const b = l[$];
      b.row !== $ + u && (f = !0, b.row = $ + u);
    }
    return f;
  }
  for (let l = 0; l < 4; l++) {
    let c = !1;
    for (const d of l % 2 ? [...t].reverse() : t)
      r(d) && (c = !0);
    if (!c) break;
  }
}
function he(n, s = Qt, i = {}, o = {}) {
  Ke(n);
  const e = _e(s, i), t = Ve(o), a = n.edges.filter((m) => m.label).map((m) => {
    const P = ct(m.label, 120, 12);
    return {
      edge: m,
      height: P.length * 17.4 + 8,
      width: Math.max(...P.map((Y) => it(Y, 12))) + 16
    };
  }), r = Math.max(0, ...a.map((m) => m.height)), l = Math.max(0, ...a.map((m) => m.width)), c = {
    ...t,
    nodeWidth: Math.min(t.nodeWidth, t.maxNodeWidth),
    rowGap: Math.max(t.rowGap, r + 18),
    columnGap: Math.max(t.columnGap, l + 20),
    regionGap: Math.max(t.regionGap, l - 32)
  }, d = c.terminalPlacement !== "auto", h = d ? n.nodes.find((m) => m.type === "start") : void 0, u = d ? n.nodes.find((m) => m.type === "end") : void 0, f = n.nodes.filter((m) => m !== h && m !== u), $ = n.regions ?? [], b = f.filter((m) => !m.regionId), g = [
    ...b.length ? [{ region: void 0, nodes: b }] : [],
    ...$.map((m) => ({
      region: m,
      nodes: f.filter((P) => P.regionId === m.id)
    }))
  ], y = g.filter((m) => m.nodes.length).map((m) => m.nodes.length).sort((m, P) => m - P), S = y.length ? y[Math.floor((y.length - 1) / 2)] : 1, v = Math.max(
    1,
    Math.min(
      c.maxNodesPerColumn,
      c.balanceRegions ? Math.max(3, S) : c.maxNodesPerColumn
    )
  );
  let z = 0;
  const F = [], w = g.map((m) => {
    const P = lo(m.nodes, n.edges), Y = Math.max(1, Math.ceil(P.length / v)), nt = [];
    for (let q = 0; q < Y; q++) {
      const Wt = P.slice(q * v, (q + 1) * v).map((Bt, dt) => ({
        node: Bt,
        column: z,
        row: q % 2 ? v - 1 - dt : dt,
        initialRow: q % 2 ? v - 1 - dt : dt
      }));
      nt.push(Wt), F.push(Wt), z++;
    }
    return { ...m, count: Y, cells: nt.flat() };
  }), H = Math.max(1, ...F.flat().map((m) => m.row + 1));
  c.optimizeAlignment && co(F, n.edges, H);
  const C = new Map(
    n.nodes.map((m) => [
      m.id,
      ao(
        m,
        Ze(m, e, i, s, c),
        c,
        s
      )
    ])
  ), L = (m) => C.get(m.id).height, M = Array(H).fill(64);
  for (const m of F.flat())
    M[m.row] = Math.max(M[m.row], L(m.node));
  let I = 0;
  const G = M.map((m, P) => {
    P && (I += c.rowGap);
    const Y = I + m / 2;
    return I += m, Y;
  }), U = $.length ? 26 : 0, T = (m) => m * c.nodeWidth + (m - 1) * c.columnGap + U * 2, A = w.length ? w.reduce((m, P) => m + T(P.count), 0) + (w.length - 1) * c.regionGap : c.nodeWidth, p = A + c.padding * 2, x = n.title && c.showTitle ? ct(n.title, A, 18).length * 26 + 22 : 0, k = Math.max(48, r + 18), W = h ? L(h) + k : 0, Q = c.padding + x + W;
  let R = c.padding;
  const B = [], N = [], D = fe(s, e.fontSize);
  let _ = $.length ? 44 : 0;
  for (const m of w)
    if (m.region) {
      const P = T(m.count) - 52;
      _ = Math.max(
        _,
        ct(m.region.label, P, D.titleSize).length * D.titleStep + (m.region.description ? ct(m.region.description, P, D.descriptionSize).length * D.descriptionStep : 0) + 28
      );
    }
  const Z = new Map(F.flat().map((m) => [m.node.id, m]));
  let j = $.length ? 28 : 0, tt = U;
  for (const { edge: m, height: P } of a) {
    const Y = Z.get(m.source), nt = Z.get(m.target);
    if (!Y || !nt || Y.row !== nt.row) continue;
    const q = P / 2 + 8, pt = G[Y.row];
    j = Math.max(j, q - pt), tt = Math.max(tt, q - (I - pt));
  }
  const V = _ + j, J = V + I + tt;
  for (const m of w) {
    const P = T(m.count);
    N.push({ cells: m.cells, x: R + U }), m.region && B.push({
      region: m.region,
      x: R,
      y: Q,
      width: P,
      height: J,
      style: Ut(e.region, m.region.style),
      titleLines: ct(m.region.label, P - 52, D.titleSize),
      descriptionLines: m.region.description ? ct(m.region.description, P - 52, D.descriptionSize) : [],
      headerHeight: _,
      columns: m.count
    }), R += P + c.regionGap;
  }
  let O = B[0]?.x ?? 0;
  B.forEach((m, P) => {
    const Y = B[P + 1], nt = m.x + m.width, q = Y ? (nt + Y.x) / 2 : nt;
    m.lane = { x: O, y: m.y, width: q - O, height: m.height }, O = q;
  });
  const et = Q + V, K = [];
  function rt(m, P, Y, nt, q) {
    const { height: pt, style: Wt, lines: Bt, symbol: dt } = C.get(m.id), Yt = {
      node: m,
      x: P,
      y: Y,
      width: c.nodeWidth,
      height: pt,
      style: Wt,
      lines: Bt,
      row: nt,
      column: q
    };
    dt && (Yt.symbol = {
      x: P + Yt.width / 2 - dt.width / 2,
      y: Y + pt / 2 - dt.height / 2,
      ...dt
    }), K.push(Yt);
  }
  for (const m of N) {
    const P = m.cells[0]?.column ?? 0;
    for (const Y of m.cells)
      rt(
        Y.node,
        m.x + (Y.column - P) * (c.nodeWidth + c.columnGap),
        et + G[Y.row] - L(Y.node) / 2,
        Y.row,
        Y.column
      );
  }
  const st = w.length ? Q + J : c.padding + x + W, ot = c.terminalPlacement === "left" ? c.padding + U : (p - c.nodeWidth) / 2;
  h && rt(h, ot, c.padding + x, -1, -1), u && rt(u, ot, st + k, H, -1);
  const ft = Math.max(
    180,
    st + (u ? k + L(u) : 0) + c.padding
  ), wt = B.map((m) => {
    const { x: P, anchor: Y } = de(m, c.regionHeaderAlign), nt = Math.max(
      0,
      ...m.titleLines.map((q) => it(q, D.titleSize)),
      ...m.descriptionLines.map((q) => it(q, D.descriptionSize))
    );
    return {
      x: Y === "middle" ? P - nt / 2 : Y === "end" ? P - nt : P,
      y: (m.lane ?? m).y,
      width: nt,
      // A first-row top port stem ends 10px below the header.
      height: m.headerHeight - 4
    };
  }), zt = ro(
    K,
    B,
    wt,
    n.edges,
    p,
    ft,
    e
  );
  return {
    width: p,
    height: ft,
    nodes: K,
    regions: B,
    edges: zt,
    theme: e,
    options: c
  };
}
function Mt(n, s, i) {
  return n.map((o, e) => `<tspan x="${s}" dy="${e ? i : 0}">${E(o)}</tspan>`).join("");
}
function fo(n, s, i) {
  const { style: o, node: e, lines: t, symbol: a } = n, { x: r, y: l, width: c, height: d } = a ?? n, h = r + c / 2, u = l + d / 2, f = e.type, $ = Vt(f, s), b = i && (f === "activity" || f === "decision") ? i.fill(f, o.fill, e.style?.fill) : o.fill, g = `stroke="${E(o.stroke)}" stroke-width="${o.lineWidth}"`, y = `fill="${E(b)}" ${g}${i && !$ ? i.shadow : ""}`;
  let S;
  if (f === "decision")
    S = `<polygon points="${h},${l} ${r + c},${u} ${h},${l + d} ${r},${u}" ${y}/>`;
  else if (a && $ === "dot")
    S = `<circle cx="${h}" cy="${u}" r="${c / 2}" ${y}/>`;
  else if (a && $ === "ring") {
    const H = c / 2 - Math.max(4, o.lineWidth / 2 + 2);
    S = `<circle cx="${h}" cy="${u}" r="${c / 2}" fill="#ffffff" ${g}/><circle cx="${h}" cy="${u}" r="${H}" fill="${E(b)}"/>`;
  } else e.shape === "ellipse" ? S = `<ellipse cx="${h}" cy="${u}" rx="${c / 2}" ry="${d / 2}" ${y}/>` : S = `<rect x="${r}" y="${l}" width="${c}" height="${d}" rx="${$ ? d / 2 : o.radius}" ${y}/>`;
  const v = o.fontSize * 1.45, z = a ? r + c + Nt : h, F = a ? u - Nt - t.length * v + o.fontSize : u - (t.length - 1) * o.fontSize * 0.725 + o.fontSize * 0.35, w = `<text x="${z}" y="${F}" text-anchor="${a ? "start" : "middle"}" fill="${E(o.textColor)}" font-family="${E(o.fontFamily)}" font-size="${o.fontSize}" font-weight="${o.fontWeight}">${Mt(t, z, v)}</text>`;
  return `<g data-node-id="${E(e.id)}" data-node-type="${e.type}"><title>${E(e.label)}</title>${S}${w}</g>`;
}
function ho(n, s, i) {
  const { points: o, style: e } = n, t = E(e.stroke);
  let a = "";
  if (e.arrow && o.length > 1) {
    const r = o.at(-1), l = o.at(-2), c = 7 + e.lineWidth, d = Math.sign(r.x - l.x), h = Math.sign(r.y - l.y), u = r.x - d * c, f = r.y - h * c, $ = `${u + h * c * 0.45},${f - d * c * 0.45}`, b = `${u - h * c * 0.45},${f + d * c * 0.45}`, g = s ? e.lineWidth / 2 : 0, y = Math.abs(h) * c * 0.45, S = Math.abs(d) * c * 0.45;
    i.push({
      x: Math.min(r.x, u - y) - g,
      y: Math.min(r.y, f - S) - g,
      width: Math.abs(d) * c + 2 * (y + g),
      height: Math.abs(h) * c + 2 * (S + g)
    }), a = s ? `<polyline points="${$} ${r.x},${r.y} ${b}" fill="none" stroke="${t}" stroke-width="${e.lineWidth}" stroke-linejoin="round" stroke-linecap="round"/>` : `<polygon points="${r.x},${r.y} ${$} ${b}" fill="${t}"/>`;
  }
  return a;
}
function uo(n, s, i, o, e, t) {
  const { style: a } = n, r = E(a.stroke), l = a.dashed ? ` stroke-dasharray="${i ? "4 3" : "6 5"}"` : "";
  return `<g data-edge-source="${E(n.edge.source)}" data-edge-target="${E(n.edge.target)}" data-edge-index="${s}"><path d="${o}"${e} fill="none" stroke="${r}" stroke-width="${a.lineWidth}" stroke-linejoin="round" stroke-linecap="round"${l}/>${t}</g>`;
}
function go(n, s = Qt, i = {}, o = {}, e = "uis-flow") {
  const t = he(n, s, i, o), a = s === "yunlong", r = e.replace(/[^A-Za-z0-9_-]/g, "") || "uis-flow", l = a ? Be(i, r) : void 0, c = n.title ?? "流程图", d = a ? 400 : 600, h = fe(s, t.theme.fontSize), u = [], f = t.regions.map((A, p) => {
    const { x, y: k, width: W, height: Q } = A.lane ?? A, { x: R, anchor: B } = de(A, t.options.regionHeaderAlign), N = A.titleLines.length * h.titleStep, D = N + A.descriptionLines.length * h.descriptionStep, _ = k + (A.headerHeight - D) / 2, Z = _ + h.titleStep / 2 + h.titleSize * 0.35, j = _ + N + h.descriptionStep / 2 + h.descriptionSize * 0.35, tt = `<rect x="${x}" y="${k}" width="${W}" height="${A.headerHeight}" fill="${E(A.style.fill)}"/>`;
    p && u.push(`<path d="M${x} ${k}v${Q}" stroke="${E(A.style.stroke)}"/>`);
    const V = `<text data-region-field="label" x="${R}" y="${Z}" font-size="${h.titleSize}" font-weight="${d}" fill="${E(A.style.titleColor)}">${Mt(A.titleLines, R, h.titleStep)}</text>`, J = A.descriptionLines.length ? `<text data-region-field="description" x="${R}" y="${j}" font-size="${h.descriptionSize}" fill="${E(A.style.textColor)}">${Mt(A.descriptionLines, R, h.descriptionStep)}</text>` : "";
    return `<g data-region-id="${E(A.region.id)}" text-anchor="${B}">${tt}${V}${J}</g>`;
  }).join("");
  let $ = "";
  const b = t.regions[0], g = t.regions.at(-1);
  if (b && g) {
    const { x: A, y: p, height: x } = b.lane ?? b, k = g.lane ?? g, W = k.x + k.width - A, Q = E(b.style.stroke);
    $ = `<g data-swimlane-pool="true">${f}<g fill="none" stroke="${Q}" stroke-width="1"><rect x="${A}" y="${p}" width="${W}" height="${x}"/><path d="M${A} ${p + b.headerHeight}h${W}"/>${u.join("")}</g></g>`;
  }
  const y = [], S = t.edges.map((A) => ho(A, a, y)), v = Ie(t, y), z = [], F = `x="0" y="0" width="${t.width}" height="${t.height}"`, w = t.edges.map((A, p) => {
    const x = v[p];
    let k = "";
    if (x.masks.length) {
      const W = `${r}-crossing-${p}`, Q = x.masks.map(
        ({ data: R, width: B }) => `<path d="${R}" fill="none" stroke="black" stroke-width="${B}"/>`
      ).join("");
      z.push(
        `<mask id="${W}" maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse" ${F}><rect ${F} fill="white"/>${Q}</mask>`
      ), k = ` mask="url(#${W})"`;
    }
    return uo(A, p, a, x.data, k, S[p]);
  }).join(""), H = z.length ? `<defs>${z.join("")}</defs>` : "", C = t.nodes.map((A) => fo(A, t.options, l)).join(""), L = t.edges.map((A, p) => {
    const { label: x } = A;
    if (!x) return "";
    const k = x.x + x.width / 2, W = a ? "" : ` stroke="${E(t.theme.region.stroke)}" stroke-width=".7"`, Q = `<rect x="${x.x}" y="${x.y}" width="${x.width}" height="${x.height}" rx="${a ? 4 : 5}" fill="${E(t.theme.background)}"${W}/>`, R = `<text x="${k}" y="${x.y + 16}" font-size="12" text-anchor="middle" fill="${E(A.style.textColor)}">${Mt(x.lines, k, 17)}</text>`;
    return `<g data-edge-label="${E(A.edge.label)}" data-edge-index="${p}">${Q}${R}</g>`;
  }).join(""), M = t.options.padding, I = n.title && t.options.showTitle ? `<text data-flow-title="true" x="${M}" y="${M + 18}" font-size="18" font-weight="${d}" fill="${E(t.theme.region.titleColor)}">${Mt(ct(n.title, t.width - M * 2, 18), M, 26)}</text>` : "", G = a ? ` font-size="${t.theme.fontSize}" font-weight="400"` : "", U = `<rect data-background="true" width="${t.width}" height="${t.height}" fill="${E(t.theme.background)}"/>`, T = n.nodes.length ? "" : `<text x="${t.width / 2}" y="${t.height / 2}" text-anchor="middle" fill="${E(t.theme.region.textColor)}">暂无节点，请添加活动或判断</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${t.width}" height="${t.height}" viewBox="0 0 ${t.width} ${t.height}" role="img" aria-label="${E(c)}" style="display:block;max-width:100%;height:auto" font-family="${E(t.theme.fontFamily)}"${G}><title>${E(c)} — 流程图</title>${l?.defs ?? ""}${H}${U}${I}${$}${w}${C}${L}${T}</svg>`;
}
function po(n, s) {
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
const $o = ["data-editable"], yo = {
  key: 0,
  role: "alert",
  style: { padding: "24px", color: "#b42318" }
}, mo = ["innerHTML"], xo = ["aria-label"], wo = /* @__PURE__ */ re({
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
    const o = n, e = i, t = `uis-flow-${ue()}`, a = Ot(() => {
      try {
        return {
          svg: go(o.data, o.preset, o.theme, o.options, t),
          error: null
        };
      } catch (g) {
        return { svg: "", error: g instanceof Error ? g : new Error(String(g)) };
      }
    });
    jt(
      () => a.value.error,
      (g) => {
        g && e("error", g);
      },
      { immediate: !0 }
    );
    const r = Ct(null), l = Ct(""), c = ie();
    jt(
      [() => o.editable, () => o.data, () => a.value.svg],
      () => {
        c.value = void 0;
      }
    );
    async function d(g) {
      if (!o.editable || !(g.target instanceof Element) || !(g.currentTarget instanceof HTMLElement)) return;
      const y = po(g.target, o.data);
      if (!y) return;
      const S = g.currentTarget.getBoundingClientRect(), v = y.element.getBoundingClientRect(), z = y.element.hasAttribute("data-edge-source"), F = (z ? g.clientX : v.left + v.width / 2) - S.left, w = (z ? g.clientY : v.top + v.height / 2) - S.top, H = Math.min(240, Math.max(0, S.width - 8)), C = Math.max(4, Math.min(F - H / 2, S.width - H - 4)), L = Math.max(2, Math.min(w - 26, S.height - 54));
      l.value = y.text, c.value = { label: y.label, text: y.text, apply: y.apply, left: C, top: L, width: H }, await ye(), r.value?.focus({ preventScroll: !0 }), r.value?.select();
    }
    function h() {
      const g = c.value;
      if (c.value = void 0, !g || l.value === g.text) return;
      const y = l.value.trim();
      if (y !== g.text)
        try {
          const S = g.apply(y);
          he(S, o.preset, o.theme, o.options), e("update:data", S);
        } catch (S) {
          e("error", S instanceof Error ? S : new Error(String(S)));
        }
    }
    function u(g) {
      g.isComposing || g.keyCode === 229 || (g.key === "Escape" ? (g.preventDefault(), g.stopPropagation(), c.value = void 0) : g.key === "Enter" && !g.shiftKey && (g.preventDefault(), h()));
    }
    function f() {
      if (a.value.error) throw a.value.error;
      return a.value.svg;
    }
    async function $(g) {
      try {
        const y = await Dt(f(), g);
        return e("exported", y), y;
      } catch (y) {
        throw e("error", y), y;
      }
    }
    async function b(g) {
      try {
        await ce(f(), { filename: "flowchart", ...g });
      } catch (y) {
        throw e("error", y), y;
      }
    }
    return s({ getSvg: f, exportImage: $, download: b }), (g, y) => (ut(), gt("div", {
      class: "flowchart-diagram",
      style: Tt(n.editable ? { position: "relative" } : void 0),
      "data-editable": n.editable || void 0
    }, [
      a.value.error ? (ut(), gt("div", yo, se(a.value.error.message), 1)) : (ut(), gt("div", {
        key: 1,
        onClick: d,
        innerHTML: a.value.svg
      }, null, 8, mo)),
      c.value ? ge((ut(), gt("textarea", {
        key: 2,
        ref_key: "input",
        ref: r,
        "onUpdate:modelValue": y[0] || (y[0] = (S) => l.value = S),
        "aria-label": c.value.label,
        rows: "2",
        style: Tt([{ position: "absolute", "z-index": "1", "box-sizing": "border-box", height: "52px", resize: "none", background: "#fff", color: "#182d48", border: "1px solid #1d5bd6", "border-radius": "6px", outline: "2px solid #a9c8ff", padding: "5px 8px", font: "14px/20px 'Microsoft YaHei', sans-serif", "box-shadow": "0 4px 12px #13295120" }, { left: c.value.left + "px", top: c.value.top + "px", width: c.value.width + "px" }]),
        onBlur: h,
        onKeydown: u
      }, null, 44, xo)), [
        [pe, l.value]
      ]) : $e("", !0)
    ], 12, $o));
  }
}), ko = {
  install(n) {
    n.component("FishboneDiagram", je), n.component("FlowchartDiagram", wo);
  }
};
export {
  Gt as FLOWCHART_LIMITS,
  je as FishboneDiagram,
  wo as FlowchartDiagram,
  $t as TREE_LIMITS,
  xe as countNodes,
  ko as default,
  Ue as defaultFlowchartOptions,
  Qt as defaultFlowchartPreset,
  ce as downloadSvgImage,
  Dt as exportSvgImage,
  qt as fishboneAppearanceOptions,
  It as fishboneThemes,
  Oe as flowchartThemes,
  Se as layoutFishbone,
  he as layoutFlowchart,
  Le as renderFishboneSvg,
  go as renderFlowchartSvg,
  Ve as resolveFlowchartOptions,
  _e as resolveFlowchartTheme,
  ke as resolveTheme,
  Ke as validateFlowchart,
  me as validateTree
};
