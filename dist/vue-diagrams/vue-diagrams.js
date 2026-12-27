import { ref as Ct, shallowRef as ie, watch as It, defineComponent as re, computed as Ot, openBlock as ut, createElementBlock as gt, normalizeStyle as jt, unref as bt, toDisplayString as se, useId as ue, withDirectives as ge, vModelText as pe, createCommentVNode as $e, nextTick as ye } from "vue";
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
const Tt = {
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
  if (typeof n != "string" || !Object.prototype.hasOwnProperty.call(Tt, n))
    throw new Error(`未知样式：${String(n)}`);
  if (!s || typeof s != "object" || Array.isArray(s))
    throw new Error("theme 必须为对象");
  const i = Tt[n], o = Object.fromEntries(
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
  const o = ke(s, i), { fontSize: e } = o, t = e * 1.4, a = (n.children ?? []).map((y, A) => {
    const F = [];
    let T = 0, I = 0;
    const H = (p, w, S, z) => {
      const B = Ht(p.label, 210, e), R = F.length;
      F.push({ node: p, depth: w, parent: S, path: z, text: B, offset: T }), T += B.length * t + 20, I = Math.max(I, w), p.children?.forEach((Y, N) => H(Y, w + 1, R, [...z, N]));
    };
    return y.children?.forEach((p, w) => H(p, 0, -1, [w])), { node: y, index: A, rows: F, span: Math.max(145, T + 60), width: 400 + I * 20 };
  }), r = Math.max(145, ...a.filter((y) => y.index % 2 === 0).map((y) => y.span)), l = Math.max(
    145,
    ...a.filter((y) => y.index % 2 === 1).map((y) => y.span)
  ), c = e + 1, d = Math.max(
    78,
    ...a.map((y) => Ht(y.node.label, 230, c).length * c * 1.4 + 48)
  ), h = e + 3, u = Math.max(
    ...n.label.split(`
`).map((y) => it(y, h))
  ), g = be(o.headStyle, o.headWidth, u), $ = Ht(n.label, g.textWidth, h), k = Math.max(
    g.minHeight,
    ($.length * h * 1.4 + 12) / g.textHeightRatio
  ), f = Math.max(d + r, k / 2 + 20), m = Math.max(f + l + d, f + k / 2 + 20), M = [];
  for (let y = 0; y < Math.ceil(a.length / 2); y++)
    M.push(Math.max(a[y * 2]?.width ?? 0, a[y * 2 + 1]?.width ?? 0));
  const C = Math.max(850, M.reduce((y, A) => y + A, 0) + g.width + 130), E = C - g.width - 16, L = o.lineWidth * 0.65, b = [], W = [], O = [], Q = (y, A, F, T, I, H, p = "connector", w) => b.push({ x1: y, y1: A, x2: F, y2: T, color: I, width: H, opacity: 1, kind: p, node: w });
  Q(
    74,
    f,
    E + g.width * 0.22,
    f,
    o.spineColor,
    o.lineWidth + 1,
    "spine"
  );
  for (const y of a) {
    const A = Math.floor(y.index / 2), F = 100 + M.slice(0, A).reduce((j, tt) => j + tt, 0), T = M[A], I = y.index % 2 === 0 ? -1 : 1, H = I === -1 ? r : l, p = F + T - 18, w = p - 135, S = f + I * H, z = o.branchColors[y.index % o.branchColors.length], B = { path: [y.index], role: "category" };
    Q(p, f, w, S, z, o.lineWidth, "bone", B);
    const R = Ht(y.node.label, 230, c), Y = R.length * c * 1.4 + 32, N = I === -1 ? S - Y - 8 : S + 8, Z = Math.max(110, Math.min(294, it(y.node.label, c) + 64));
    O.push({
      kind: "category",
      direction: I,
      x: w - Z / 2,
      y: N,
      width: Z,
      height: Y,
      fill: o.background,
      stroke: z,
      radius: o.nodeRadius,
      node: B
    }), W.push({
      x: w,
      y: N + c + 16 + (o.categoryStyle === "fin" ? I * 6 : 0),
      lines: R,
      color: z,
      size: c,
      weight: 600,
      anchor: "middle",
      node: B
    });
    const D = I === -1 ? S + 26 : f + 30, X = y.rows.map((j) => ({
      x: F + j.depth * 20,
      y: D + j.offset
    }));
    y.rows.forEach((j, tt) => {
      const V = X[tt], J = V.y + j.text.length * t + 3, _ = { path: [y.index, ...j.path], role: "cause" };
      if (W.push({
        x: V.x + 5,
        y: V.y + e,
        lines: j.text,
        color: j.depth === 0 ? o.textColor : o.mutedColor,
        size: e,
        weight: 500,
        anchor: "start",
        node: _
      }), j.parent === -1) {
        const et = le(
          p,
          f,
          w,
          S,
          Math.abs(J - f) / H,
          o.boneStyle
        ), K = Math.max(...j.text.map((rt) => it(rt, e)));
        o.causeStyle === "card" && O.push({
          kind: "cause",
          x: V.x - 2,
          y: V.y - 6,
          width: K + 18,
          height: j.text.length * t + 12,
          fill: o.background,
          stroke: z,
          radius: Math.min(o.nodeRadius, 8),
          node: _
        }), Q(
          o.causeStyle === "card" ? V.x + K + 16 : V.x,
          J,
          et.x,
          J,
          z,
          L,
          "cause",
          _
        );
      } else {
        const et = X[j.parent], K = y.rows[j.parent], rt = et.y + K.text.length * t + 3, st = V.x - 10;
        Q(st, rt, st, J, z, L, "connector", _), Q(
          st,
          J,
          V.x + Math.max(...j.text.map((ot) => it(ot, e))) + 8,
          J,
          z,
          L,
          "connector",
          _
        );
      }
    });
  }
  return O.push({
    kind: "head",
    x: E,
    y: f - k / 2,
    width: g.width,
    height: k,
    fill: o.headBackground,
    stroke: o.spineColor,
    radius: o.headStyle === "label" ? o.nodeRadius : o.nodeRadius + 4,
    node: { path: [], role: "head" }
  }), W.push({
    x: E + g.width * g.textCenter,
    y: f + k * (g.textY - 0.5) - ($.length - 1) * h * 0.7 + h * 0.3,
    lines: $,
    color: o.headTextColor,
    size: h,
    weight: 600,
    anchor: "middle",
    node: { path: [], role: "head" }
  }), { width: C, height: m, lines: b, labels: W, boxes: O, theme: o };
}
function v(n) {
  return n.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").replace(
    /[&<>"']/g,
    (s) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[s]
  );
}
const vt = (n) => n ? ` data-node-path="${n.path.join(".")}" data-node-role="${n.role}"` : "", U = (n, s = "") => `<path d="${n}" ${s}/>`, Rt = (n, s, i, o = "") => `<circle cx="${n}" cy="${s}" r="${i}" ${o}/>`, Et = (n, s = n.radius) => `<rect x="${n.x}" y="${n.y}" width="${n.width}" height="${n.height}" rx="${s}"/>`;
function Me(n, s) {
  const { x: i, y: o, width: e, height: t } = n, a = s.theme, r = (g, $) => `${i + e * g} ${o + t * $}`, l = a.headStyle, c = !["rounded", "label"].includes(l), d = `data-part="head" data-style="${l}" fill="${v(n.fill)}" stroke="${v(c ? a.headTextColor : n.stroke)}" stroke-opacity="${c ? 0.4 : 1}" stroke-width="${c ? Math.max(1, a.lineWidth * 0.65) : a.lineWidth}" stroke-linejoin="round"`;
  let h = "", u = "";
  if (l === "fish" ? u = `M${r(0.11, 0.12)} C${r(0.23, 0.035)} ${r(0.65, 0.12)} ${r(0.9, 0.36)} Q${r(0.975, 0.44)} ${r(0.985, 0.52)} C${r(0.76, 0.72)} ${r(0.38, 0.955)} ${r(0.13, 0.92)} Q${r(0.045, 0.91)} ${r(0.065, 0.8)} C${r(0.13, 0.61)} ${r(0.13, 0.4)} ${r(0.065, 0.23)} Q${r(0.045, 0.16)} ${r(0.11, 0.12)} Z` : l === "slim" ? u = `M${r(0.075, 0.5)} C${r(0.075, 0.25)} ${r(0.29, 0.12)} ${r(0.56, 0.13)} C${r(0.8, 0.14)} ${r(0.965, 0.32)} ${r(0.98, 0.5)} C${r(0.965, 0.68)} ${r(0.8, 0.86)} ${r(0.56, 0.87)} C${r(0.29, 0.88)} ${r(0.075, 0.75)} ${r(0.075, 0.5)} Z` : l === "shark" ? u = `M${r(0.085, 0.085)} C${r(0.31, 0.025)} ${r(0.76, 0.12)} ${r(0.98, 0.43)} L${r(0.74, 0.5)} Q${r(0.83, 0.58)} ${r(0.935, 0.61)} C${r(0.745, 0.845)} ${r(0.43, 0.96)} ${r(0.095, 0.935)} Q${r(0.17, 0.5)} ${r(0.085, 0.085)} Z` : l === "roundfish" ? u = `M${r(0.13, 0.045)} C${r(0.37, 0.065)} ${r(0.745, 0.21)} ${r(0.955, 0.42)} Q${r(1, 0.5)} ${r(0.955, 0.58)} C${r(0.745, 0.79)} ${r(0.37, 0.935)} ${r(0.13, 0.955)} Q${r(0.055, 0.96)} ${r(0.055, 0.865)} L${r(0.055, 0.135)} Q${r(0.055, 0.04)} ${r(0.13, 0.045)} Z` : l === "carp" ? u = `M${r(0.075, 0.5)} C${r(0.075, 0.225)} ${r(0.225, 0.055)} ${r(0.44, 0.055)} C${r(0.67, 0.055)} ${r(0.88, 0.29)} ${r(0.975, 0.455)} Q${r(1, 0.5)} ${r(0.975, 0.545)} C${r(0.88, 0.71)} ${r(0.67, 0.945)} ${r(0.44, 0.945)} C${r(0.225, 0.945)} ${r(0.075, 0.775)} ${r(0.075, 0.5)} Z` : l === "sunfish" ? u = `M${r(0.1, 0.055)} C${r(0.43, 0.015)} ${r(0.76, 0.16)} ${r(0.98, 0.395)} L${r(0.65, 0.505)} Q${r(0.76, 0.6)} ${r(0.915, 0.65)} C${r(0.73, 0.865)} ${r(0.45, 0.98)} ${r(0.105, 0.945)} Q${r(0.2, 0.5)} ${r(0.1, 0.055)} Z` : l === "triangle" ? u = `M${r(0.12, 0.06)} L${r(0.965, 0.465)} Q${r(1, 0.5)} ${r(0.965, 0.535)} L${r(0.12, 0.94)} Q${r(0.075, 0.965)} ${r(0.075, 0.91)} L${r(0.075, 0.09)} Q${r(0.075, 0.035)} ${r(0.12, 0.06)} Z` : l === "rounded" ? h = Et(n, Math.min(t / 2, 38)) : h = Et(n), c) {
    let g = "";
    const $ = l === "shark" || l === "sunfish";
    if (l === "fish" || l === "slim" || $ || l === "carp") {
      const k = i + e * ($ ? 0.4 : l === "slim" ? 0.84 : 0.67), f = o + t * (l === "slim" ? 0.32 : 0.25);
      g += Rt(
        k,
        f,
        l === "slim" ? 3.2 : 4,
        `data-feature="eye" fill="${v(a.headTextColor)}" stroke="none" opacity=".75"`
      );
    }
    ["triangle", "roundfish"].includes(l) || (g += U(
      `M${r(0.15, 0.3)} C${r(0.12, 0.41)} ${r(0.12, 0.59)} ${r(0.15, 0.7)}`,
      `data-feature="gill" fill="none" stroke="${v(a.headTextColor)}" stroke-width="1.2" stroke-opacity=".27" stroke-linecap="round"`
    )), l === "slim" && (g += U(
      `M${r(0.915, 0.58)} Q${r(0.946, 0.59)} ${r(0.97, 0.55)}`,
      `data-feature="mouth" fill="none" stroke="${v(a.headTextColor)}" stroke-width="1" stroke-opacity=".5" stroke-linecap="round"`
    )), h = U(u, `data-feature="silhouette"${$ ? ' data-mouth="notch"' : ""}`) + g;
  }
  return `<g ${d}${vt(n.node)}>${h}</g>`;
}
function Ce(n, s) {
  const { theme: i } = s, o = n.x1, e = n.y1;
  let t = "";
  if (i.tailStyle === "fork")
    t = U(
      `M${o} ${e - 7} C${o - 18} ${e - 17} ${o - 40} ${e - 34} 15 ${e - 34} Q23 ${e - 13} 35 ${e} Q23 ${e + 13} 15 ${e + 34} C${o - 40} ${e + 34} ${o - 18} ${e + 17} ${o} ${e + 7} Z`
    ), t += U(
      `M${o - 4} ${e - 3} L26 ${e - 26} M${o - 4} ${e + 3} L26 ${e + 26}`,
      'fill="none" opacity=".35"'
    );
  else if (i.tailStyle === "fan") {
    t = U(
      `M${o} ${e - 6} Q45 ${e - 20} 23 ${e - 35} Q5 ${e} 23 ${e + 35} Q45 ${e + 20} ${o} ${e + 6} Z`
    );
    for (const a of [-23, -11, 0, 11, 23])
      t += U(`M${o - 3} ${e} L21 ${e + a}`, 'fill="none" opacity=".3"');
  } else i.tailStyle === "crescent" ? (t = U(
    `M${o} ${e - 6} Q40 ${e - 10} 15 ${e - 38} Q32 ${e} 15 ${e + 38} Q40 ${e + 10} ${o} ${e + 6} Z`
  ), t += U(`M${o - 6} ${e} H37`, 'fill="none" opacity=".3"')) : t = U(`M28 ${e - 18} L${o} ${e} L28 ${e + 18}`, 'fill="none"');
  return `<g data-part="tail" data-style="${i.tailStyle}" fill="${v(i.headBackground)}" stroke="${v(i.spineColor)}" stroke-width="${i.lineWidth}" stroke-linecap="round" stroke-linejoin="round">${t}</g>`;
}
function ve(n, s) {
  const { x1: i, x2: o, y1: e } = n, { theme: t } = s, a = o - i, r = Math.max(4, t.lineWidth * 2.2);
  let l = "";
  if (t.spineStyle === "tapered")
    l = U(
      `M${i} ${e} C${i + a * 0.25} ${e - r} ${o - a * 0.2} ${e - r} ${o} ${e - 2} L${o} ${e + 2} C${o - a * 0.2} ${e + r} ${i + a * 0.25} ${e + r} ${i} ${e} Z`,
      `fill="${v(t.spineColor)}" stroke="none" opacity=".85"`
    ), l += U(
      `M${i + 20} ${e} H${o}`,
      `fill="none" stroke-width="${Math.max(0.6, t.lineWidth * 0.4)}"`
    );
  else if (t.spineStyle === "vertebrae") {
    l = U(`M${i} ${e} H${o}`, `stroke-width="${t.lineWidth}"`);
    const c = Math.min(80, Math.floor(a / 27)), d = a / Math.max(1, c);
    for (let h = 1; h < c; h++) {
      const u = i + d * h, g = Math.min(6, d * 0.22);
      l += U(
        `M${u - g} ${e - r} Q${u} ${e - r - 2} ${u + g} ${e - r} Q${u + g - 2} ${e} ${u + g} ${e + r} Q${u} ${e + r + 2} ${u - g} ${e + r} Q${u - g + 2} ${e} ${u - g} ${e - r} Z`,
        `fill="${v(t.headBackground)}" stroke-width="${t.lineWidth * 0.65}"`
      );
    }
  } else t.spineStyle === "double" ? l = U(
    `M${i} ${e} Q${i} ${e - r} ${i + 10} ${e - r} H${o} M${i} ${e} Q${i} ${e + r} ${i + 10} ${e + r} H${o}`,
    `fill="none" stroke-width="${t.lineWidth * 0.8}"`
  ) : l = `<line x1="${i}" y1="${e}" x2="${o}" y2="${e}" stroke-width="${n.width}"/>`;
  return `<g data-part="spine" data-style="${t.spineStyle}" stroke="${v(t.spineColor)}" stroke-linecap="round" fill="none">${l}</g>`;
}
function Ee(n, s) {
  const { x1: i, y1: o, x2: e, y2: t, width: a } = n, { theme: r } = s, l = le(i, o, e, t, 0.5, r.boneStyle);
  let c = "";
  if (r.boneStyle === "curved")
    c = U(
      `M${i} ${o} Q${(i + e) / 2 + 30} ${(o + t) / 2} ${e} ${t}`,
      `fill="none" stroke-width="${a}"`
    );
  else if (r.boneStyle === "tapered") {
    const d = Math.hypot(e - i, t - o), h = Math.max(2.5, a * 1.5), u = -(t - o) / d * h, g = (e - i) / d * h;
    c = U(
      `M${i + u} ${o + g} Q${(i + e) / 2 + u * 0.45} ${(o + t) / 2 + g * 0.45} ${e} ${t} Q${(i + e) / 2 - u * 0.45} ${(o + t) / 2 - g * 0.45} ${i - u} ${o - g} Z`,
      `fill="${v(n.color)}" stroke="none" opacity=".8"`
    );
  } else r.boneStyle === "jointed" ? (c = U(
    `M${i} ${o} L${l.x} ${l.y} L${e} ${t}`,
    `fill="none" stroke-width="${a}"`
  ), c += Rt(
    l.x,
    l.y,
    Math.max(3, a * 1.6),
    `fill="${v(r.background)}" stroke-width="${a * 0.8}"`
  )) : c = `<line x1="${i}" y1="${o}" x2="${e}" y2="${t}" stroke-width="${a}"/>`;
  return r.boneStyle !== "straight" && (c += Rt(
    i,
    o,
    Math.max(3, a * 1.7),
    `fill="${v(r.background)}" stroke-width="${a * 0.8}"`
  )), `<g data-part="bone" data-style="${r.boneStyle}" stroke="${v(n.color)}" stroke-linecap="round" stroke-linejoin="round"${vt(n.node)}>${c}</g>`;
}
function ze(n, s) {
  const { x: i, y: o, width: e, height: t } = n, { theme: a } = s;
  let r = "", l = n.fill;
  if (a.categoryStyle === "fin") {
    const d = i + e * 0.5;
    r = n.direction === -1 ? U(
      `M${i + 18} ${o} H${i + e - 18} Q${i + e} ${o} ${i + e} ${o + 14} V${o + t - 24} Q${i + e} ${o + t - 12} ${i + e - 14} ${o + t - 12} H${d + 18} L${d} ${o + t} L${d - 18} ${o + t - 12} H${i + 14} Q${i} ${o + t - 12} ${i} ${o + t - 24} V${o + 14} Q${i} ${o} ${i + 18} ${o} Z`
    ) : U(
      `M${d} ${o} L${d + 18} ${o + 12} H${i + e - 14} Q${i + e} ${o + 12} ${i + e} ${o + 24} V${o + t - 14} Q${i + e} ${o + t} ${i + e - 18} ${o + t} H${i + 18} Q${i} ${o + t} ${i} ${o + t - 14} V${o + 24} Q${i} ${o + 12} ${i + 14} ${o + 12} H${d - 18} Z`
    );
  } else a.categoryStyle === "pill" ? r = Et(n, Math.min(t / 2, 28)) : a.categoryStyle === "ribbon" ? r = U(
    `M${i} ${o} H${i + e} L${i + e - 12} ${o + t / 2} L${i + e} ${o + t} H${i} L${i + 12} ${o + t / 2} Z`
  ) : r = Et(n);
  const c = a.categoryStyle === "outline" ? "" : `<g fill="${v(n.stroke)}" fill-opacity=".1" stroke="none">${r}</g>`;
  return `<g data-part="category" data-style="${a.categoryStyle}" fill="${v(l)}" stroke="${v(n.stroke)}" stroke-width="${a.lineWidth * 0.75}" stroke-linejoin="round"${vt(n.node)}>${r}${c}</g>`;
}
function We(n) {
  const s = n.lines.find((t) => t.kind === "spine"), i = n.lines.filter((t) => t.kind === "bone").map((t) => Ee(t, n)).join(""), o = n.lines.filter((t) => t.kind === "cause" || t.kind === "connector").map((t) => {
    const a = `<line x1="${t.x1}" y1="${t.y1}" x2="${t.x2}" y2="${t.y2}" stroke="${v(t.color)}" stroke-width="${t.width}" opacity="${t.opacity}" stroke-linecap="round"/>`, r = t.kind === "cause" && n.theme.causeStyle === "dot" ? Rt(t.x1, t.y1, 2.4, `fill="${v(t.color)}"`) : "";
    return `<g data-part="${t.kind}"${t.kind === "cause" ? ` data-style="${n.theme.causeStyle}"` : ""}${vt(t.node)}>${a}${r}</g>`;
  }).join(""), e = n.boxes.map(
    (t) => t.kind === "head" ? Me(t, n) : t.kind === "category" ? ze(t, n) : `<g data-part="cause-card" fill="${v(t.fill)}" stroke="${v(t.stroke)}" stroke-opacity=".4" stroke-width=".8"${vt(t.node)}>${Et(t)}</g>`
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
  return `<path data-background-pattern="${o}" d="${l.join("")}" fill="none" stroke="${v(e)}" ${c}/>`;
}
function Le(n, s = "ocean", i = {}) {
  const o = Se(n, s, i), { width: e, height: t, theme: a } = o, r = We(o), l = o.labels.map(
    (c) => `<text x="${c.x}" y="${c.y}" fill="${v(c.color)}" font-size="${c.size}" font-weight="${c.weight}" text-anchor="${c.anchor}"${c.node ? ` data-node-path="${c.node.path.join(".")}" data-node-role="${c.node.role}"` : ""}>${c.lines.map((d, h) => `<tspan x="${c.x}" dy="${h === 0 ? 0 : c.size * 1.4}">${v(d)}</tspan>`).join("")}</text>`
  ).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${e}" height="${t}" viewBox="0 0 ${e} ${t}" role="img" aria-label="${v(n.label)}" style="display:block;max-width:100%;height:auto;max-height:100%" font-family="${v(a.fontFamily)}"><title>${v(n.label)} — 鱼骨图</title><rect data-background="true" width="${e}" height="${t}" fill="${v(a.background)}"/>${He(o)}${r}${l}</svg>`;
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
    await new Promise((f, m) => {
      h.onload = () => f(), h.onerror = () => m(new Error("图片渲染失败")), h.src = d;
    });
    const u = document.createElement("canvas");
    u.width = l, u.height = c;
    const g = u.getContext("2d");
    if (!g) throw new Error("浏览器不支持 Canvas 2D");
    (i === "jpeg" || s.background) && (g.fillStyle = s.background ?? "#ffffff", g.fillRect(0, 0, l, c)), g.drawImage(h, 0, 0, l, c);
    const $ = `image/${i}`, k = await new Promise(
      (f, m) => u.toBlob(
        (M) => M ? f(M) : m(new Error("图片编码失败")),
        $,
        e
      )
    );
    if (k.type !== $)
      throw new Error(`当前浏览器不支持 ${i.toUpperCase()} 编码，请选择 PNG 或 SVG`);
    return k;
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
    const { x: h, y: u, scale: g } = o.value;
    d.x === h && d.y === u && d.scale === g || (o.value = d, s({ ...d }));
  }
  function a(d, h, u) {
    const g = Math.min(4, Math.max(0.5, u)), $ = g / o.value.scale;
    t({
      x: h.x - (d.x - o.value.x) * $,
      y: h.y - (d.y - o.value.y) * $,
      scale: g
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
    function u(b) {
      const W = d.getBoundingClientRect();
      return {
        x: b.clientX - W.left - W.width / 2,
        y: b.clientY - W.top - W.height / 2
      };
    }
    function g() {
      const [b, W] = h.values();
      return W ? {
        x: (b.x + W.x) / 2,
        y: (b.y + W.y) / 2,
        distance: Math.hypot(b.x - W.x, b.y - W.y)
      } : { ...b, distance: 0 };
    }
    function $(b) {
      if (!(b.button !== 0 || h.size >= 2)) {
        b.preventDefault(), h.set(b.pointerId, u(b)), e.value = !0;
        try {
          d.setPointerCapture(b.pointerId);
        } catch {
        }
      }
    }
    function k(b) {
      h.delete(b) && (e.value = h.size > 0, d.hasPointerCapture?.(b) && d.releasePointerCapture(b));
    }
    function f(b) {
      k(b.pointerId);
    }
    function m(b) {
      d.hasPointerCapture?.(b.pointerId) || f(b);
    }
    function M(b) {
      if (!h.has(b.pointerId)) return;
      if (b.pointerType === "mouse" && !(b.buttons & 1)) return f(b);
      const W = g();
      h.set(b.pointerId, u(b));
      const O = g(), Q = W.distance ? O.distance / W.distance : 1;
      a(W, O, o.value.scale * Q);
    }
    function C(b) {
      if (!b.deltaX && !b.deltaY) return;
      b.preventDefault();
      const W = b.deltaMode === 1 ? 16 : b.deltaMode === 2 ? d.clientHeight : 1;
      if (b.shiftKey || Math.abs(b.deltaX) > Math.abs(b.deltaY))
        t({
          ...o.value,
          x: o.value.x - (b.deltaX || b.deltaY) * W,
          y: o.value.y - (b.shiftKey ? 0 : b.deltaY * W)
        });
      else {
        const O = u(b);
        a(O, O, o.value.scale * 1.15 ** (-b.deltaY * W / 100));
      }
    }
    const E = new AbortController(), L = { signal: E.signal };
    return d.addEventListener("pointerdown", $, L), d.addEventListener("pointermove", M, L), d.addEventListener("pointerup", f, L), d.addEventListener("pointercancel", f, L), d.addEventListener("pointerleave", m, L), d.addEventListener("lostpointercapture", f, L), d.addEventListener("wheel", C, { ...L, passive: !1 }), d.addEventListener("dblclick", l, L), () => {
      E.abort();
      for (const b of h.keys()) k(b);
    };
  }
  return It([i, n], ([d, h], u, g) => {
    h || l(), d && h && g(c(d));
  }), { viewport: i, view: o, dragging: e, zoomTo: r, resetView: l };
}
const Fe = {
  key: 0,
  role: "alert",
  style: { padding: "24px", color: "#b42318" }
}, Pe = ["innerHTML"], Ie = /* @__PURE__ */ re({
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
        const y = Le(o.data, o.preset, o.theme), A = o.theme.background ?? Tt[o.preset].background;
        return { svg: y, background: A === "none" || A === "transparent" ? void 0 : A, error: null };
      } catch (y) {
        return { svg: "", error: y instanceof Error ? y : new Error(String(y)) };
      }
    });
    It(
      () => t.value.error,
      (y) => {
        y && e("error", y);
      },
      { immediate: !0 }
    );
    const a = Ot(() => o.interactive && !t.value.error), { viewport: r, view: l, dragging: c, resetView: d, zoomTo: h } = Ae(
      a,
      (y) => e("view-change", y)
    ), u = Ct(!1), g = /* @__PURE__ */ new Set();
    let $ = null, k = null;
    function f(y) {
      return y instanceof Element ? y.closest("[data-node-path]") : null;
    }
    function m(y) {
      const A = y.getAttribute("data-node-path") ?? "", F = A ? A.split(".").map(Number) : [];
      if (F.some((p) => !Number.isInteger(p) || p < 0)) return null;
      let T = o.data, I = null;
      for (const p of F)
        if (I = T ?? null, T = T?.children?.[p], !T) return null;
      const H = F.length === 0 ? "head" : F.length === 1 ? "category" : "cause";
      return {
        node: T,
        id: T.id,
        label: T.label,
        path: F,
        role: H,
        depth: F.length,
        parent: I,
        category: F.length ? o.data.children?.[F[0]] ?? null : null
      };
    }
    function M(y) {
      y.button === 0 && (k = null, g.add(y.pointerId), $ = g.size === 1 ? { x: y.clientX, y: y.clientY, element: f(y.target) } : null);
    }
    function C(y) {
      $ && Math.hypot(y.clientX - $.x, y.clientY - $.y) > 5 && ($ = null);
    }
    function E(y) {
      g.has(y.pointerId) && C(y), u.value = !c.value && !g.size && !!f(y.target);
    }
    function L(y) {
      u.value = !1, !(y.type === "pointerleave" && r.value?.hasPointerCapture?.(y.pointerId)) && g.delete(y.pointerId) && (C(y), k = {
        id: y.pointerId,
        element: y.type === "pointerup" ? $?.element ?? null : null,
        time: y.timeStamp
      }, $ = null);
    }
    function b(y) {
      const A = k;
      if (k = null, g.size || y.button !== 0) return;
      const F = A && Math.abs(y.timeStamp - A.time) < 400 && (!("pointerId" in y) || y.pointerId === A.id);
      if (F && !A.element) return;
      const T = f(y.target) ?? (F ? A.element : null);
      if (!T || !r.value?.contains(T)) return;
      const I = m(T);
      I && (e("node-click", I), o.nodeClick?.(I));
    }
    function W() {
      if (t.value.error) throw t.value.error;
      return t.value.svg;
    }
    async function O(y) {
      try {
        const A = await Dt(W(), y);
        return e("exported", A), A;
      } catch (A) {
        throw e("error", A), A;
      }
    }
    async function Q(y) {
      try {
        await ce(W(), y);
      } catch (A) {
        throw e("error", A), A;
      }
    }
    return s({ getSvg: W, exportImage: O, download: Q, resetView: d, zoomTo: h }), (y, A) => (ut(), gt("div", {
      ref_key: "viewport",
      ref: r,
      class: "fishbone-diagram",
      style: jt([
        { "min-width": "0", "min-height": "0", overflow: "hidden" },
        a.value && bt(r) ? {
          backgroundColor: t.value.background,
          cursor: bt(c) ? "grabbing" : u.value ? "pointer" : "grab",
          touchAction: "none",
          userSelect: "none"
        } : u.value ? { cursor: "pointer" } : void 0
      ]),
      onPointerdown: M,
      onPointermove: E,
      onPointerup: L,
      onPointercancel: L,
      onPointerleave: L,
      onLostpointercapture: L,
      onClick: b
    }, [
      t.value.error ? (ut(), gt("div", Fe, se(t.value.error.message), 1)) : (ut(), gt("div", {
        key: 1,
        class: "fishbone-canvas",
        style: jt([{ display: "flex", "align-items": "center", "justify-content": "center", width: "100%", height: "100%", "transform-origin": "center center" }, {
          transform: a.value ? `translate(${bt(l).x}px, ${bt(l).y}px) scale(${bt(l).scale})` : void 0
        }]),
        innerHTML: t.value.svg
      }, null, 12, Pe))
    ], 36));
  }
}), je = /([A-Za-z0-9_]+(?:[./-][A-Za-z0-9_]+)*|.)([)）\]】〕〉》」』｝”’，。、；：！？!?,.;:]*)/gsu;
function ct(n, s, i) {
  return n.split(/\r\n?|\n/).flatMap((o) => {
    const e = [];
    let t = "";
    const a = (r) => {
      t && it(t + r, i) > s && (e.push(t), t = ""), t += r;
    };
    for (const r of o.matchAll(je)) {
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
function Te(n, s) {
  const { edges: i, nodes: o, regions: e, options: t } = n, a = i.map(({ points: h }) => ({
    data: h.map((u, g) => `${g ? "L" : "M"}${xt(u)}`).join(" "),
    masks: []
  }));
  if (t.edgeCrossing === "plain") return a;
  const r = [
    ...o,
    ...e.map((h) => {
      const { x: u, y: g, width: $ } = h.lane ?? h;
      return { x: u, y: g, width: $, height: h.headerHeight };
    }),
    ...i.flatMap(({ label: h }) => h ? [h] : []),
    ...s
  ], l = [], c = [];
  return i.map(({ points: h }, u) => {
    const g = [];
    for (let $ = 1; $ < h.length; $++) {
      const k = h[$ - 1], f = h[$], m = { owner: u, a: k, b: f, horizontal: k.y === f.y, hits: [] };
      if (g.push(m), m.horizontal ? k.x === f.x : k.x !== f.x) continue;
      for (const C of m.horizontal ? c : l) {
        if (C.owner === u) continue;
        const E = m.horizontal ? m : C, L = m.horizontal ? C : m;
        if (!Jt(L.a.x, E.a.x, E.b.x) || !Jt(E.a.y, L.a.y, L.b.y)) continue;
        const b = m.horizontal ? Math.abs(L.a.x - k.x) : Math.abs(E.a.y - k.y);
        m.hits.push({ distance: b, under: C });
      }
      (m.horizontal ? l : c).push(m);
    }
    return g;
  }).forEach((h, u) => {
    if (!h.some(($) => $.hits.length)) return;
    const g = [`M${xt(h[0].a)}`];
    for (const $ of h)
      Re(g, $, a, n, r), g.push(`L${xt($.b)}`);
    a[u].data = g.join(" ");
  }), a;
}
function Re(n, s, i, o, e) {
  const { a: t, b: a, horizontal: r, owner: l, hits: c } = s;
  if (!c.length) return;
  const d = o.edges[l].style.lineWidth, h = Math.sign(a.x - t.x), u = Math.sign(a.y - t.y), g = Math.hypot(a.x - t.x, a.y - t.y), $ = (m) => ({ x: t.x + h * m, y: t.y + u * m }), k = c.reduce(
    (m, M) => Math.max(m, o.edges[M.under.owner].style.lineWidth + 2),
    Math.max(6, d + 2)
  ), f = [];
  for (const m of c.sort((M, C) => M.distance - C.distance)) {
    const M = f.at(-1);
    M && m.distance - M.at(-1).distance < k * 2 + 2 ? M.push(m) : f.push([m]);
  }
  for (const m of f) {
    const M = m[0].distance, C = m.at(-1).distance, E = Math.min(k, M - 1, g - C - 1), L = d / 2 + 1.5;
    if (m.some(({ under: Q }) => E < L + o.edges[Q.owner].style.lineWidth / 2))
      continue;
    const b = $(M - E), W = $(C + E), O = (C - M) / 2 + E;
    for (const Q of [1, 0]) {
      const y = Q ? -1 : 1, A = b.x - u * y * E, F = b.y + h * y * E, T = Math.min(b.x, W.x, A) - L, I = Math.max(b.x, W.x, A) + L, H = Math.min(b.y, W.y, F) - L, p = Math.max(b.y, W.y, F) + L;
      if (e.some(
        (S) => S.x < I && S.x + S.width > T && S.y < p && S.y + S.height > H
      ))
        continue;
      const w = `A${O} ${E} ${r ? 0 : 90} 0 ${Q} ${xt(W)}`;
      n.push(`L${xt(b)} ${w}`);
      for (const S of new Set(m.map((z) => z.under.owner)))
        i[S].masks.push({ data: `M${xt(b)} ${w}`, width: d + 3 });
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
    const s = Tt[n], i = ee[n], o = n === "midnight";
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
  const l = new Map(n.map((p) => [p.node.id, p])), c = s.map((p) => p.lane ?? p), d = c.map(({ x: p, y: w, width: S }, z) => ({
    x: p,
    y: w,
    width: S,
    height: s[z].headerHeight
  })), h = [...n, ...i], u = /* @__PURE__ */ new Map();
  if (r)
    for (const { source: p, target: w } of o) {
      const S = u.get(p) ?? [];
      S.push(w), u.set(p, S);
    }
  const g = o.map((p) => {
    const w = l.get(p.source), S = l.get(p.target), [z, B] = oo(w, S, p, u);
    return { edge: p, from: oe(w, z), to: oe(S, B) };
  }), $ = /* @__PURE__ */ new Set([12, e - 12]), k = /* @__PURE__ */ new Set([12, t - 12]);
  for (const { x: p } of c.slice(1))
    $.add(p - at), $.add(p + at);
  for (const p of h)
    $.add(p.x - 18), $.add(p.x + p.width + 18), $.add(p.x + p.width / 2), k.add(p.y - 18), k.add(p.y + p.height + 18), k.add(p.y + p.height / 2);
  for (const { from: p, to: w } of g)
    for (const S of [p.stem, w.stem])
      $.add(S.x), k.add(S.y);
  const f = [...$].sort((p, w) => p - w), m = [...k].sort((p, w) => p - w), M = new Map(f.map((p, w) => [p, w])), C = new Map(m.map((p, w) => [p, w])), E = f.length, L = m.length, b = E * L, W = new Uint8Array(b);
  for (let p = 0; p < L; p++)
    for (let w = 0; w < E; w++) {
      const S = { x: f[w], y: m[p] };
      h.some((z) => Je(S, z)) && (W[p * E + w] = 1);
    }
  const O = /* @__PURE__ */ new Map(), Q = /* @__PURE__ */ new Map(), y = new Uint8Array(b);
  function A(p, w) {
    const S = p.y === w.y, z = S ? p.y : p.x, B = S ? Math.min(p.x, w.x) : Math.min(p.y, w.y), R = S ? Math.max(p.x, w.x) : Math.max(p.y, w.y);
    let Y = 0;
    for (const N of c) {
      const Z = S ? N.y : N.x, D = Z + (S ? N.height : N.width), X = Math.min(Math.abs(z - Z), Math.abs(z - D)), j = S ? N.x : N.y, tt = j + (S ? N.width : N.height), V = Math.min(R, tt) - Math.max(B, j);
      if (V <= 0) continue;
      const J = N.y + s[0].headerHeight;
      if (S && z > N.y - at && z < J + 8 || !S && B < J && X < at || !S && X < 8) return 1 / 0;
      r && X < at && (Y = Math.max(Y, V * (1 - X / at)));
    }
    return Y;
  }
  const F = (p) => ({
    x: f[p % E],
    y: m[Math.floor(p / E)]
  });
  function T(p) {
    if (O.has(p)) return O.get(p);
    const w = p % E, S = Math.floor(p / E), z = F(p), B = [
      [w - 1, S, 1],
      [w + 1, S, 1],
      [w, S - 1, 2],
      [w, S + 1, 2]
    ], R = [];
    for (const [Y, N, Z] of B) {
      if (Y < 0 || N < 0 || Y >= E || N >= L) continue;
      const D = N * E + Y, X = F(D);
      W[D] || h.some((j) => _t(z, X, j, at)) || R.push({
        index: D,
        direction: Z,
        border: A(z, X),
        distance: Math.abs(z.x - X.x) + Math.abs(z.y - X.y),
        key: `${Math.min(p, D)}:${Math.max(p, D)}`
      });
    }
    return O.set(p, R), R;
  }
  const I = [];
  for (const { edge: p, from: w, to: S } of g) {
    const z = C.get(w.stem.y) * E + M.get(w.stem.x), B = C.get(S.stem.y) * E + M.get(S.stem.x), R = new Float64Array(b * 3).fill(1 / 0), Y = new Int32Array(b * 3).fill(-1), N = new no(), Z = z * 3;
    R[Z] = 0, N.push({ state: Z, score: 0 });
    let D = -1;
    for (; ; ) {
      const _ = N.pop();
      if (!_) break;
      const et = Math.floor(_.state / 3), K = _.state % 3, rt = F(et), st = Math.abs(rt.x - S.stem.x) + Math.abs(rt.y - S.stem.y);
      if (!(_.score > R[_.state] + st + 1e-3)) {
        if (et === B) {
          D = _.state;
          break;
        }
        for (const ot of T(et)) {
          const ft = ot.index * 3 + ot.direction, wt = R[_.state] + ot.distance + (K && K !== ot.direction ? 22 : 0) + (K === ot.direction && y[et] & 3 - K ? 60 : 0) + ot.border + (Q.get(ot.key) ?? 0) * (ot.distance * 0.7 + 14);
          if (wt < R[ft]) {
            R[ft] = wt, Y[ft] = _.state;
            const zt = F(ot.index);
            N.push({
              state: ft,
              score: wt + Math.abs(zt.x - S.stem.x) + Math.abs(zt.y - S.stem.y)
            });
          }
        }
      }
    }
    if (D < 0 && r) return;
    if (D < 0)
      throw new Error(
        `无法为 ${p.source} → ${p.target} 找到避障路径，请增大节点/区域间距或调整连接端口`
      );
    const X = [];
    let j = D, tt = 0;
    for (; j >= 0; ) {
      const _ = Math.floor(j / 3), et = j % 3;
      r && et === tt && (y[_] = y[_] | et), tt = et, X.push(F(_));
      const K = Y[j];
      if (K >= 0) {
        const rt = Math.floor(K / 3), st = `${Math.min(_, rt)}:${Math.max(_, rt)}`;
        Q.set(st, (Q.get(st) ?? 0) + 1);
      }
      j = K;
    }
    X.reverse();
    const V = io([w.boundary, ...X, S.boundary]), J = Ut(a.edge, p.style);
    I.push({ edge: p, points: V, style: J });
  }
  const H = [...n, ...d];
  for (const p of I) {
    const { edge: w } = p;
    if (!w.label) continue;
    const S = ct(w.label, 120, 12), z = so(p, S, I, H, e, t, r);
    if (!z) {
      if (r) return;
      throw new Error(
        `连线 ${w.source} → ${w.target} 标注空间不足，请缩短标注或增大布局间距`
      );
    }
    p.label = { ...z, lines: S }, H.push(z);
  }
  return I.forEach(({ points: p }, w) => {
    const { from: S, to: z } = g[w];
    p[0] = S.point, p[p.length - 1] = z.point;
  }), I;
}
function so(n, s, i, o, e, t, a) {
  const r = Math.max(...s.map((u) => it(u, 12))) + 16, l = s.length * 17 + 8, c = n.points.slice(1).map((u, g) => {
    const $ = n.points[g];
    return { a: $, b: u, length: Math.abs($.x - u.x) + Math.abs($.y - u.y) };
  }).sort((u, g) => g.length - u.length);
  function d(u, g, $, k) {
    const f = {
      x: u.x + (g.x - u.x) * $ - r / 2,
      y: u.y + (g.y - u.y) * $ - l / 2 + k,
      width: r,
      height: l
    };
    if (f.x >= 4 && f.y >= 4 && f.x + f.width <= e - 4 && f.y + f.height <= t - 4 && !o.some((m) => to(f, m)))
      return f;
  }
  function h(u, g) {
    for (const $ of i) {
      const { points: k, style: f } = $, m = k.at(-1);
      if (f.arrow && _t(m, m, u, 10)) return !1;
      for (let M = 1; M < k.length; M++) {
        const C = k[M - 1], E = k[M];
        if (!($ === n && C === g) && _t(C, E, u, 5))
          return !1;
      }
    }
    return !0;
  }
  if (a) {
    const u = c.slice(0, 6);
    for (const { a: g, b: $ } of u)
      for (const k of [0.5, 0.3, 0.7, 0.15, 0.85]) {
        const f = d(g, $, k, 0);
        if (f && h(f, g)) return f;
      }
    if (s.length === 1) {
      for (const { a: g, b: $ } of u)
        if (g.y === $.y)
          for (const k of [-l / 2 - 6, l / 2 + 6]) {
            const f = d(g, $, 0.5, k);
            if (f && h(f, g)) return f;
          }
    }
  }
  for (const { a: u, b: g } of c)
    for (const $ of [0.5, 0.3, 0.7])
      for (const k of [0, -l - 6, l + 6]) {
        const f = d(u, g, $, k);
        if (f) return f;
      }
}
function ao(n, s, i, o) {
  const { nodeWidth: e, maxNodeHeight: t } = i, a = Vt(n.type, i), r = n.type === "decision", l = a && a !== "pill" || r && o === "yunlong" ? Ne[n.type] : void 0, c = n.shape === "ellipse", d = l || r ? 2 : c ? 1.6 : 1, h = l ? Nt * 2 : a ? 22 : r || c ? 28 : 32, u = l?.height ?? (a ? 44 : r ? 90 : c ? 72 : 64), g = l ? (e - l.width) / 2 - Nt * 2 : e * (r ? 0.47 : c ? 0.68 : 0.8);
  let $ = s.fontSize, k = ct(n.label, g, $);
  const f = () => Math.ceil(Math.max(u, k.length * $ * 1.45 * d + h));
  for (; $ > 10 && (f() > t || l && k.some((C) => it(C, $) > g)); )
    $ = Math.max(10, $ - 1), k = ct(n.label, g, $);
  const m = Math.max(1, Math.floor((t - h) / ($ * 1.45 * d)));
  if (k.length > m) {
    k = k.slice(0, m);
    let C = k.at(-1);
    for (; C && it(C + "…", $) > g; )
      C = Array.from(C).slice(0, -1).join("");
    k[k.length - 1] = C + "…";
  }
  const M = Math.min(t, f());
  return { symbol: l, lines: k, height: M, style: { ...s, fontSize: $ } };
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
    const h = l.map(($, k) => {
      let f = 0;
      const m = [], M = [];
      for (let C = 0; C <= c; C++) {
        const E = d[C] + a($, k + C);
        (!C || E < m[C - 1]) && (f = C), M.push(f), m.push(f === C ? E : m[C - 1]);
      }
      return d = m, M;
    });
    let u = c, g = !1;
    for (let $ = l.length - 1; $ >= 0; $--) {
      u = h[$][u];
      const k = l[$];
      k.row !== $ + u && (g = !0, k.row = $ + u);
    }
    return g;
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
  const e = _e(s, i), t = Ve(o), a = n.edges.filter((x) => x.label).map((x) => {
    const P = ct(x.label, 120, 12);
    return {
      edge: x,
      height: P.length * 17.4 + 8,
      width: Math.max(...P.map((G) => it(G, 12))) + 16
    };
  }), r = Math.max(0, ...a.map((x) => x.height)), l = Math.max(0, ...a.map((x) => x.width)), c = {
    ...t,
    nodeWidth: Math.min(t.nodeWidth, t.maxNodeWidth),
    rowGap: Math.max(t.rowGap, r + 18),
    columnGap: Math.max(t.columnGap, l + 20),
    regionGap: Math.max(t.regionGap, l - 32)
  }, d = c.terminalPlacement !== "auto", h = d ? n.nodes.find((x) => x.type === "start") : void 0, u = d ? n.nodes.find((x) => x.type === "end") : void 0, g = n.nodes.filter((x) => x !== h && x !== u), $ = n.regions ?? [], k = g.filter((x) => !x.regionId), f = [
    ...k.length ? [{ region: void 0, nodes: k }] : [],
    ...$.map((x) => ({
      region: x,
      nodes: g.filter((P) => P.regionId === x.id)
    }))
  ], m = f.filter((x) => x.nodes.length).map((x) => x.nodes.length).sort((x, P) => x - P), M = m.length ? m[Math.floor((m.length - 1) / 2)] : 1, C = Math.max(
    1,
    Math.min(
      c.maxNodesPerColumn,
      c.balanceRegions ? Math.max(3, M) : c.maxNodesPerColumn
    )
  );
  let E = 0;
  const L = [], b = f.map((x) => {
    const P = lo(x.nodes, n.edges), G = Math.max(1, Math.ceil(P.length / C)), nt = [];
    for (let q = 0; q < G; q++) {
      const Wt = P.slice(q * C, (q + 1) * C).map((Bt, dt) => ({
        node: Bt,
        column: E,
        row: q % 2 ? C - 1 - dt : dt,
        initialRow: q % 2 ? C - 1 - dt : dt
      }));
      nt.push(Wt), L.push(Wt), E++;
    }
    return { ...x, count: G, cells: nt.flat() };
  }), W = Math.max(1, ...L.flat().map((x) => x.row + 1));
  c.optimizeAlignment && co(L, n.edges, W);
  const O = new Map(
    n.nodes.map((x) => [
      x.id,
      ao(
        x,
        Ze(x, e, i, s, c),
        c,
        s
      )
    ])
  ), Q = (x) => O.get(x.id).height, y = Array(W).fill(64);
  for (const x of L.flat())
    y[x.row] = Math.max(y[x.row], Q(x.node));
  let A = 0;
  const F = y.map((x, P) => {
    P && (A += c.rowGap);
    const G = A + x / 2;
    return A += x, G;
  }), T = $.length ? 26 : 0, I = (x) => x * c.nodeWidth + (x - 1) * c.columnGap + T * 2, H = b.length ? b.reduce((x, P) => x + I(P.count), 0) + (b.length - 1) * c.regionGap : c.nodeWidth, p = H + c.padding * 2, w = n.title && c.showTitle ? ct(n.title, H, 18).length * 26 + 22 : 0, S = Math.max(48, r + 18), z = h ? Q(h) + S : 0, B = c.padding + w + z;
  let R = c.padding;
  const Y = [], N = [], Z = fe(s, e.fontSize);
  let D = $.length ? 44 : 0;
  for (const x of b)
    if (x.region) {
      const P = I(x.count) - 52;
      D = Math.max(
        D,
        ct(x.region.label, P, Z.titleSize).length * Z.titleStep + (x.region.description ? ct(x.region.description, P, Z.descriptionSize).length * Z.descriptionStep : 0) + 28
      );
    }
  const X = new Map(L.flat().map((x) => [x.node.id, x]));
  let j = $.length ? 28 : 0, tt = T;
  for (const { edge: x, height: P } of a) {
    const G = X.get(x.source), nt = X.get(x.target);
    if (!G || !nt || G.row !== nt.row) continue;
    const q = P / 2 + 8, pt = F[G.row];
    j = Math.max(j, q - pt), tt = Math.max(tt, q - (A - pt));
  }
  const V = D + j, J = V + A + tt;
  for (const x of b) {
    const P = I(x.count);
    N.push({ cells: x.cells, x: R + T }), x.region && Y.push({
      region: x.region,
      x: R,
      y: B,
      width: P,
      height: J,
      style: Ut(e.region, x.region.style),
      titleLines: ct(x.region.label, P - 52, Z.titleSize),
      descriptionLines: x.region.description ? ct(x.region.description, P - 52, Z.descriptionSize) : [],
      headerHeight: D,
      columns: x.count
    }), R += P + c.regionGap;
  }
  let _ = Y[0]?.x ?? 0;
  Y.forEach((x, P) => {
    const G = Y[P + 1], nt = x.x + x.width, q = G ? (nt + G.x) / 2 : nt;
    x.lane = { x: _, y: x.y, width: q - _, height: x.height }, _ = q;
  });
  const et = B + V, K = [];
  function rt(x, P, G, nt, q) {
    const { height: pt, style: Wt, lines: Bt, symbol: dt } = O.get(x.id), Yt = {
      node: x,
      x: P,
      y: G,
      width: c.nodeWidth,
      height: pt,
      style: Wt,
      lines: Bt,
      row: nt,
      column: q
    };
    dt && (Yt.symbol = {
      x: P + Yt.width / 2 - dt.width / 2,
      y: G + pt / 2 - dt.height / 2,
      ...dt
    }), K.push(Yt);
  }
  for (const x of N) {
    const P = x.cells[0]?.column ?? 0;
    for (const G of x.cells)
      rt(
        G.node,
        x.x + (G.column - P) * (c.nodeWidth + c.columnGap),
        et + F[G.row] - Q(G.node) / 2,
        G.row,
        G.column
      );
  }
  const st = b.length ? B + J : c.padding + w + z, ot = c.terminalPlacement === "left" ? c.padding + T : (p - c.nodeWidth) / 2;
  h && rt(h, ot, c.padding + w, -1, -1), u && rt(u, ot, st + S, W, -1);
  const ft = Math.max(
    180,
    st + (u ? S + Q(u) : 0) + c.padding
  ), wt = Y.map((x) => {
    const { x: P, anchor: G } = de(x, c.regionHeaderAlign), nt = Math.max(
      0,
      ...x.titleLines.map((q) => it(q, Z.titleSize)),
      ...x.descriptionLines.map((q) => it(q, Z.descriptionSize))
    );
    return {
      x: G === "middle" ? P - nt / 2 : G === "end" ? P - nt : P,
      y: (x.lane ?? x).y,
      width: nt,
      // A first-row top port stem ends 10px below the header.
      height: x.headerHeight - 4
    };
  }), zt = ro(
    K,
    Y,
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
    regions: Y,
    edges: zt,
    theme: e,
    options: c
  };
}
function Mt(n, s, i) {
  return n.map((o, e) => `<tspan x="${s}" dy="${e ? i : 0}">${v(o)}</tspan>`).join("");
}
function fo(n, s, i) {
  const { style: o, node: e, lines: t, symbol: a } = n, { x: r, y: l, width: c, height: d } = a ?? n, h = r + c / 2, u = l + d / 2, g = e.type, $ = Vt(g, s), k = i && (g === "activity" || g === "decision") ? i.fill(g, o.fill, e.style?.fill) : o.fill, f = `stroke="${v(o.stroke)}" stroke-width="${o.lineWidth}"`, m = `fill="${v(k)}" ${f}${i && !$ ? i.shadow : ""}`;
  let M;
  if (g === "decision")
    M = `<polygon points="${h},${l} ${r + c},${u} ${h},${l + d} ${r},${u}" ${m}/>`;
  else if (a && $ === "dot")
    M = `<circle cx="${h}" cy="${u}" r="${c / 2}" ${m}/>`;
  else if (a && $ === "ring") {
    const W = c / 2 - Math.max(4, o.lineWidth / 2 + 2);
    M = `<circle cx="${h}" cy="${u}" r="${c / 2}" fill="#ffffff" ${f}/><circle cx="${h}" cy="${u}" r="${W}" fill="${v(k)}"/>`;
  } else e.shape === "ellipse" ? M = `<ellipse cx="${h}" cy="${u}" rx="${c / 2}" ry="${d / 2}" ${m}/>` : M = `<rect x="${r}" y="${l}" width="${c}" height="${d}" rx="${$ ? d / 2 : o.radius}" ${m}/>`;
  const C = o.fontSize * 1.45, E = a ? r + c + Nt : h, L = a ? u - Nt - t.length * C + o.fontSize : u - (t.length - 1) * o.fontSize * 0.725 + o.fontSize * 0.35, b = `<text x="${E}" y="${L}" text-anchor="${a ? "start" : "middle"}" fill="${v(o.textColor)}" font-family="${v(o.fontFamily)}" font-size="${o.fontSize}" font-weight="${o.fontWeight}">${Mt(t, E, C)}</text>`;
  return `<g data-node-id="${v(e.id)}" data-node-type="${e.type}"><title>${v(e.label)}</title>${M}${b}</g>`;
}
function ho(n, s, i) {
  const { points: o, style: e } = n, t = v(e.stroke);
  let a = "";
  if (e.arrow && o.length > 1) {
    const r = o.at(-1), l = o.at(-2), c = 7 + e.lineWidth, d = Math.sign(r.x - l.x), h = Math.sign(r.y - l.y), u = r.x - d * c, g = r.y - h * c, $ = `${u + h * c * 0.45},${g - d * c * 0.45}`, k = `${u - h * c * 0.45},${g + d * c * 0.45}`, f = s ? e.lineWidth / 2 : 0, m = Math.abs(h) * c * 0.45, M = Math.abs(d) * c * 0.45;
    i.push({
      x: Math.min(r.x, u - m) - f,
      y: Math.min(r.y, g - M) - f,
      width: Math.abs(d) * c + 2 * (m + f),
      height: Math.abs(h) * c + 2 * (M + f)
    }), a = s ? `<polyline points="${$} ${r.x},${r.y} ${k}" fill="none" stroke="${t}" stroke-width="${e.lineWidth}" stroke-linejoin="round" stroke-linecap="round"/>` : `<polygon points="${r.x},${r.y} ${$} ${k}" fill="${t}"/>`;
  }
  return a;
}
function uo(n, s, i, o, e, t) {
  const { style: a } = n, r = v(a.stroke), l = a.dashed ? ` stroke-dasharray="${i ? "4 3" : "6 5"}"` : "";
  return `<g data-edge-source="${v(n.edge.source)}" data-edge-target="${v(n.edge.target)}" data-edge-index="${s}"><path d="${o}"${e} fill="none" stroke="${r}" stroke-width="${a.lineWidth}" stroke-linejoin="round" stroke-linecap="round"${l}/>${t}</g>`;
}
function go(n, s = Qt, i = {}, o = {}, e = "uis-flow") {
  const t = he(n, s, i, o), a = s === "yunlong", r = e.replace(/[^A-Za-z0-9_-]/g, "") || "uis-flow", l = a ? Be(i, r) : void 0, c = n.title ?? "流程图", d = a ? 400 : 600, h = fe(s, t.theme.fontSize), u = [], g = t.regions.map((H, p) => {
    const { x: w, y: S, width: z, height: B } = H.lane ?? H, { x: R, anchor: Y } = de(H, t.options.regionHeaderAlign), N = H.titleLines.length * h.titleStep, Z = N + H.descriptionLines.length * h.descriptionStep, D = S + (H.headerHeight - Z) / 2, X = D + h.titleStep / 2 + h.titleSize * 0.35, j = D + N + h.descriptionStep / 2 + h.descriptionSize * 0.35, tt = `<rect x="${w}" y="${S}" width="${z}" height="${H.headerHeight}" fill="${v(H.style.fill)}"/>`;
    p && u.push(`<path d="M${w} ${S}v${B}" stroke="${v(H.style.stroke)}"/>`);
    const V = `<text data-region-field="label" x="${R}" y="${X}" font-size="${h.titleSize}" font-weight="${d}" fill="${v(H.style.titleColor)}">${Mt(H.titleLines, R, h.titleStep)}</text>`, J = H.descriptionLines.length ? `<text data-region-field="description" x="${R}" y="${j}" font-size="${h.descriptionSize}" fill="${v(H.style.textColor)}">${Mt(H.descriptionLines, R, h.descriptionStep)}</text>` : "";
    return `<g data-region-id="${v(H.region.id)}" text-anchor="${Y}">${tt}${V}${J}</g>`;
  }).join("");
  let $ = "";
  const k = t.regions[0], f = t.regions.at(-1);
  if (k && f) {
    const { x: H, y: p, height: w } = k.lane ?? k, S = f.lane ?? f, z = S.x + S.width - H, B = v(k.style.stroke);
    $ = `<g data-swimlane-pool="true">${g}<g fill="none" stroke="${B}" stroke-width="1"><rect x="${H}" y="${p}" width="${z}" height="${w}"/><path d="M${H} ${p + k.headerHeight}h${z}"/>${u.join("")}</g></g>`;
  }
  const m = [], M = t.edges.map((H) => ho(H, a, m)), C = Te(t, m), E = [], L = `x="0" y="0" width="${t.width}" height="${t.height}"`, b = t.edges.map((H, p) => {
    const w = C[p];
    let S = "";
    if (w.masks.length) {
      const z = `${r}-crossing-${p}`, B = w.masks.map(
        ({ data: R, width: Y }) => `<path d="${R}" fill="none" stroke="black" stroke-width="${Y}"/>`
      ).join("");
      E.push(
        `<mask id="${z}" maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse" ${L}><rect ${L} fill="white"/>${B}</mask>`
      ), S = ` mask="url(#${z})"`;
    }
    return uo(H, p, a, w.data, S, M[p]);
  }).join(""), W = E.length ? `<defs>${E.join("")}</defs>` : "", O = t.nodes.map((H) => fo(H, t.options, l)).join(""), Q = t.edges.map((H, p) => {
    const { label: w } = H;
    if (!w) return "";
    const S = w.x + w.width / 2, z = a ? "" : ` stroke="${v(t.theme.region.stroke)}" stroke-width=".7"`, B = `<rect x="${w.x}" y="${w.y}" width="${w.width}" height="${w.height}" rx="${a ? 4 : 5}" fill="${v(t.theme.background)}"${z}/>`, R = `<text x="${S}" y="${w.y + 16}" font-size="12" text-anchor="middle" fill="${v(H.style.textColor)}">${Mt(w.lines, S, 17)}</text>`;
    return `<g data-edge-label="${v(H.edge.label)}" data-edge-index="${p}">${B}${R}</g>`;
  }).join(""), y = t.options.padding, A = n.title && t.options.showTitle ? `<text data-flow-title="true" x="${y}" y="${y + 18}" font-size="18" font-weight="${d}" fill="${v(t.theme.region.titleColor)}">${Mt(ct(n.title, t.width - y * 2, 18), y, 26)}</text>` : "", F = a ? ` font-size="${t.theme.fontSize}" font-weight="400"` : "", T = `<rect data-background="true" width="${t.width}" height="${t.height}" fill="${v(t.theme.background)}"/>`, I = n.nodes.length ? "" : `<text x="${t.width / 2}" y="${t.height / 2}" text-anchor="middle" fill="${v(t.theme.region.textColor)}">暂无节点，请添加活动或判断</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${t.width}" height="${t.height}" viewBox="0 0 ${t.width} ${t.height}" role="img" aria-label="${v(c)}" style="display:block;max-width:100%;height:auto" font-family="${v(t.theme.fontFamily)}"${F}><title>${v(c)} — 流程图</title>${l?.defs ?? ""}${W}${T}${A}${$}${b}${O}${Q}${I}</svg>`;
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
      } catch (f) {
        return { svg: "", error: f instanceof Error ? f : new Error(String(f)) };
      }
    });
    It(
      () => a.value.error,
      (f) => {
        f && e("error", f);
      },
      { immediate: !0 }
    );
    const r = Ct(null), l = Ct(""), c = ie();
    It(
      [() => o.editable, () => o.data, () => a.value.svg],
      () => {
        c.value = void 0;
      }
    );
    async function d(f) {
      if (!o.editable || !(f.target instanceof Element) || !(f.currentTarget instanceof HTMLElement)) return;
      const m = po(f.target, o.data);
      if (!m) return;
      const M = f.currentTarget.getBoundingClientRect(), C = m.element.getBoundingClientRect(), E = m.element.hasAttribute("data-edge-source"), L = (E ? f.clientX : C.left + C.width / 2) - M.left, b = (E ? f.clientY : C.top + C.height / 2) - M.top, W = Math.min(240, Math.max(0, M.width - 8)), O = Math.max(4, Math.min(L - W / 2, M.width - W - 4)), Q = Math.max(2, Math.min(b - 26, M.height - 54));
      l.value = m.text, c.value = { label: m.label, text: m.text, apply: m.apply, left: O, top: Q, width: W }, await ye(), r.value?.focus({ preventScroll: !0 }), r.value?.select();
    }
    function h() {
      const f = c.value;
      if (c.value = void 0, !f || l.value === f.text) return;
      const m = l.value.trim();
      if (m !== f.text)
        try {
          const M = f.apply(m);
          he(M, o.preset, o.theme, o.options), e("update:data", M);
        } catch (M) {
          e("error", M instanceof Error ? M : new Error(String(M)));
        }
    }
    function u(f) {
      f.isComposing || f.keyCode === 229 || (f.key === "Escape" ? (f.preventDefault(), f.stopPropagation(), c.value = void 0) : f.key === "Enter" && !f.shiftKey && (f.preventDefault(), h()));
    }
    function g() {
      if (a.value.error) throw a.value.error;
      return a.value.svg;
    }
    async function $(f) {
      try {
        const m = await Dt(g(), f);
        return e("exported", m), m;
      } catch (m) {
        throw e("error", m), m;
      }
    }
    async function k(f) {
      try {
        await ce(g(), { filename: "flowchart", ...f });
      } catch (m) {
        throw e("error", m), m;
      }
    }
    return s({ getSvg: g, exportImage: $, download: k }), (f, m) => (ut(), gt("div", {
      class: "flowchart-diagram",
      style: jt(n.editable ? { position: "relative" } : void 0),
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
        "onUpdate:modelValue": m[0] || (m[0] = (M) => l.value = M),
        "aria-label": c.value.label,
        rows: "2",
        style: jt([{ position: "absolute", "z-index": "1", "box-sizing": "border-box", height: "52px", resize: "none", background: "#fff", color: "#182d48", border: "1px solid #1d5bd6", "border-radius": "6px", outline: "2px solid #a9c8ff", padding: "5px 8px", font: "14px/20px 'Microsoft YaHei', sans-serif", "box-shadow": "0 4px 12px #13295120" }, { left: c.value.left + "px", top: c.value.top + "px", width: c.value.width + "px" }]),
        onBlur: h,
        onKeydown: u
      }, null, 44, xo)), [
        [pe, l.value]
      ]) : $e("", !0)
    ], 12, $o));
  }
}), ko = {
  install(n) {
    n.component("FishboneDiagram", Ie), n.component("FlowchartDiagram", wo);
  }
};
export {
  Gt as FLOWCHART_LIMITS,
  Ie as FishboneDiagram,
  wo as FlowchartDiagram,
  $t as TREE_LIMITS,
  xe as countNodes,
  ko as default,
  Ue as defaultFlowchartOptions,
  Qt as defaultFlowchartPreset,
  ce as downloadSvgImage,
  Dt as exportSvgImage,
  qt as fishboneAppearanceOptions,
  Tt as fishboneThemes,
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
