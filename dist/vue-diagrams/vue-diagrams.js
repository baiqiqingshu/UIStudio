import { ref as Et, shallowRef as ie, watch as jt, defineComponent as re, computed as _t, openBlock as pt, createElementBlock as $t, normalizeStyle as Tt, unref as St, toDisplayString as se, useId as ue, withDirectives as ge, vModelText as pe, createCommentVNode as $e, nextTick as ye } from "vue";
const ae = { min: 240, max: 960 }, Kt = {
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
}, me = {
  fish: [300, 160, 144, 0.465, 0.5, 0.3],
  slim: [300, 108, 158, 0.445, 0.5, 0.4],
  shark: [300, 184, 132, 0.4, 0.6, 0.36],
  roundfish: [340, 240, 158, 0.36, 0.5, 0.52],
  carp: [340, 230, 158, 0.43, 0.54, 0.4],
  sunfish: [340, 260, 132, 0.4, 0.6, 0.36],
  triangle: [340, 240, 144, 0.36, 0.5, 0.4],
  rounded: [300, 108, 246, 0.5, 0.5, 0.74],
  label: [300, 108, 258, 0.5, 0.5, 0.8]
};
function xe(n, s, i = 0) {
  const [o, e, t, a, r, l] = me[n], c = Math.sqrt(Math.max(1, i / (2 * t))), d = s ?? Math.min(ae.max, Math.ceil(o * c));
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
function ft(n) {
  return { ...n, backgroundPattern: "plain", patternColor: n.spineColor };
}
const Rt = {
  ocean: ft({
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
  mono: ft({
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
  classic: ft({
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
  forest: ft({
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
  sunset: ft({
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
  midnight: ft({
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
  industrial: ft({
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
  print: ft({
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
  ink: ft({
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
  report: ft({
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
function Pt(n) {
  return typeof n == "string" && n.trim() !== "" && !/url\s*\(/i.test(n);
}
function we(n = "ocean", s = {}) {
  if (typeof n != "string" || !Object.prototype.hasOwnProperty.call(Rt, n))
    throw new Error(`未知样式：${String(n)}`);
  if (!s || typeof s != "object" || Array.isArray(s))
    throw new Error("theme 必须为对象");
  const i = Rt[n], o = Object.fromEntries(
    Object.entries(s).filter(([, l]) => l !== void 0)
  ), e = { ...i, ...o };
  if (o.patternColor === void 0 && (e.patternColor = e.spineColor), !Array.isArray(e.branchColors) || !e.branchColors.length)
    throw new Error("branchColors 至少需要一种颜色");
  if (e.branchColors = [...e.branchColors], !e.branchColors.every(Pt)) throw new Error("branchColors 包含无效颜色");
  if (e.colorStrategy !== void 0 && !["branch", "level"].includes(e.colorStrategy))
    throw new Error("colorStrategy 必须为 branch / level");
  if (e.levelColors !== void 0) {
    if (!Array.isArray(e.levelColors) || !e.levelColors.length)
      throw new Error("levelColors 至少需要一种颜色");
    if (e.levelColors = [...e.levelColors], !e.levelColors.every(Pt)) throw new Error("levelColors 包含无效颜色");
  }
  for (const l of Object.keys(
    Kt
  ))
    if (!Kt[l].includes(e[l]))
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
    if (!Pt(e[l])) throw new Error(`${l} 必须是非空的本地颜色字符串`);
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
const mt = { nodes: 500, depth: 12, labelLength: 120, headLabelLength: 500 };
function be(n) {
  let s = 0;
  const i = /* @__PURE__ */ new WeakSet(), o = (e, t, a) => {
    if (!e || typeof e != "object" || Array.isArray(e))
      throw new Error(`${a} 必须是节点对象`);
    if (i.has(e)) throw new Error(`${a} 包含循环或重复节点引用`);
    if (i.add(e), ++s > mt.nodes) throw new Error(`最多支持 ${mt.nodes} 个节点`);
    if (t > mt.depth) throw new Error(`最多支持 ${mt.depth} 层树结构`);
    const r = e;
    if (typeof r.label != "string" || !r.label.trim())
      throw new Error(`${a}.label 必须是非空字符串`);
    const l = t === 1 ? mt.headLabelLength : mt.labelLength;
    if (Array.from(r.label).length > l) throw new Error(`${a}.label 最多 ${l} 个字符`);
    if (r.id !== void 0 && typeof r.id != "string")
      throw new Error(`${a}.id 必须是字符串`);
    if (r.color !== void 0 && !Pt(r.color))
      throw new Error(`${a}.color 必须是非空的本地颜色字符串`);
    if (r.children !== void 0) {
      if (!Array.isArray(r.children)) throw new Error(`${a}.children 必须是数组`);
      r.children.forEach((c, d) => o(c, t + 1, `${a}.children[${d}]`));
    }
  };
  o(n, 1, "data");
}
function ke(n) {
  return 1 + (n.children ?? []).reduce((s, i) => s + ke(i), 0);
}
function nt(n, s) {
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
` || e && nt(e + t, i) > s ? (o.push(e), e = t === `
` ? "" : t) : e += t;
  return o.push(e), o;
}
function Se(n, s = "ocean", i = {}) {
  be(n);
  const o = we(s, i), { fontSize: e } = o, t = e * 1.4, a = (n.children ?? []).map((v, W) => {
    const p = [];
    let k = 0, b = 0;
    const L = (j, I, R, N) => {
      const O = Ht(j.label, 210, e), G = p.length;
      p.push({ node: j, depth: I, parent: R, path: N, text: O, offset: k }), k += O.length * t + 20, b = Math.max(b, I), j.children?.forEach((Z, X) => L(Z, I + 1, G, [...N, X]));
    };
    return v.children?.forEach((j, I) => L(j, 0, -1, [I])), { node: v, index: W, rows: p, span: Math.max(145, k + 60), width: 400 + b * 20 };
  }), r = Math.max(145, ...a.filter((v) => v.index % 2 === 0).map((v) => v.span)), l = Math.max(
    145,
    ...a.filter((v) => v.index % 2 === 1).map((v) => v.span)
  ), c = e + 1, d = Math.max(
    78,
    ...a.map((v) => Ht(v.node.label, 230, c).length * c * 1.4 + 48)
  ), h = e + 3, u = Math.max(
    ...n.label.split(`
`).map((v) => nt(v, h))
  ), g = xe(o.headStyle, o.headWidth, u), $ = Ht(n.label, g.textWidth, h), w = Math.max(
    g.minHeight,
    ($.length * h * 1.4 + 12) / g.textHeightRatio
  ), f = Math.max(d + r, w / 2 + 20), m = Math.max(f + l + d, f + w / 2 + 20), M = [];
  for (let v = 0; v < Math.ceil(a.length / 2); v++)
    M.push(Math.max(a[v * 2]?.width ?? 0, a[v * 2 + 1]?.width ?? 0));
  const C = Math.max(850, M.reduce((v, W) => v + W, 0) + g.width + 130), z = C - g.width - 16, A = o.lineWidth * 0.65, x = o.levelColors ?? o.branchColors, H = (v, W) => v.color ?? (o.colorStrategy === "level" ? x[(W - 1) % x.length] : void 0), D = [], Y = [], S = [], F = (v, W, p, k, b, L, j = "connector", I) => D.push({ x1: v, y1: W, x2: p, y2: k, color: b, width: L, opacity: 1, kind: j, node: I });
  F(
    74,
    f,
    z + g.width * 0.22,
    f,
    o.spineColor,
    o.lineWidth + 1,
    "spine"
  );
  for (const v of a) {
    const W = Math.floor(v.index / 2), p = 100 + M.slice(0, W).reduce((B, tt) => B + tt, 0), k = M[W], b = v.index % 2 === 0 ? -1 : 1, L = b === -1 ? r : l, j = p + k - 18, I = j - 135, R = f + b * L, N = o.branchColors[v.index % o.branchColors.length], O = H(v.node, 2) ?? N, G = { path: [v.index], role: "category", level: 2 };
    F(j, f, I, R, O, o.lineWidth, "bone", G);
    const Z = Ht(v.node.label, 230, c), X = Z.length * c * 1.4 + 32, it = b === -1 ? R - X - 8 : R + 8, rt = Math.max(110, Math.min(294, nt(v.node.label, c) + 64));
    S.push({
      kind: "category",
      direction: b,
      x: I - rt / 2,
      y: it,
      width: rt,
      height: X,
      fill: o.background,
      stroke: O,
      radius: o.nodeRadius,
      node: G
    }), Y.push({
      x: I,
      y: it + c + 16 + (o.categoryStyle === "fin" ? b * 6 : 0),
      lines: Z,
      color: O,
      size: c,
      weight: 600,
      anchor: "middle",
      node: G
    });
    const st = b === -1 ? R + 26 : f + 30, U = v.rows.map((B) => ({
      x: p + B.depth * 20,
      y: st + B.offset
    }));
    v.rows.forEach((B, tt) => {
      const K = U[tt], ot = K.y + B.text.length * t + 3, et = B.path.length + 2, lt = H(B.node, et), ct = lt ?? N, dt = {
        path: [v.index, ...B.path],
        role: "cause",
        level: et
      };
      if (Y.push({
        x: K.x + 5,
        y: K.y + e,
        lines: B.text,
        color: lt ?? (B.depth === 0 ? o.textColor : o.mutedColor),
        size: e,
        weight: 500,
        anchor: "start",
        node: dt
      }), B.parent === -1) {
        const y = le(
          j,
          f,
          I,
          R,
          Math.abs(ot - f) / L,
          o.boneStyle
        ), P = Math.max(...B.text.map((Q) => nt(Q, e)));
        o.causeStyle === "card" && S.push({
          kind: "cause",
          x: K.x - 2,
          y: K.y - 6,
          width: P + 18,
          height: B.text.length * t + 12,
          fill: o.background,
          stroke: ct,
          radius: Math.min(o.nodeRadius, 8),
          node: dt
        }), F(
          o.causeStyle === "card" ? K.x + P + 16 : K.x,
          ot,
          y.x,
          ot,
          ct,
          A,
          "cause",
          dt
        );
      } else {
        const y = U[B.parent], P = v.rows[B.parent], Q = y.y + P.text.length * t + 3, J = K.x - 10;
        F(J, Q, J, ot, ct, A, "connector", dt), F(
          J,
          ot,
          K.x + Math.max(...B.text.map((q) => nt(q, e))) + 8,
          ot,
          ct,
          A,
          "connector",
          dt
        );
      }
    });
  }
  const T = H(n, 1), _ = ["rounded", "label"].includes(o.headStyle) ? o.spineColor : o.headTextColor;
  return S.push({
    kind: "head",
    x: z,
    y: f - w / 2,
    width: g.width,
    height: w,
    fill: o.headBackground,
    stroke: T ?? _,
    radius: o.headStyle === "label" ? o.nodeRadius : o.nodeRadius + 4,
    node: { path: [], role: "head", level: 1 }
  }), Y.push({
    x: z + g.width * g.textCenter,
    y: f + w * (g.textY - 0.5) - ($.length - 1) * h * 0.7 + h * 0.3,
    lines: $,
    color: T ?? o.headTextColor,
    size: h,
    weight: 600,
    anchor: "middle",
    node: { path: [], role: "head", level: 1 }
  }), { width: C, height: m, lines: D, labels: Y, boxes: S, theme: o };
}
function E(n) {
  return n.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").replace(
    /[&<>"']/g,
    (s) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[s]
  );
}
const kt = (n) => n ? ` data-node-path="${n.path.join(".")}" data-node-role="${n.role}" data-node-level="${n.level}"` : "", V = (n, s = "") => `<path d="${n}" ${s}/>`, Nt = (n, s, i, o = "") => `<circle cx="${n}" cy="${s}" r="${i}" ${o}/>`, zt = (n, s = n.radius) => `<rect x="${n.x}" y="${n.y}" width="${n.width}" height="${n.height}" rx="${s}"/>`;
function Me(n, s) {
  const { x: i, y: o, width: e, height: t } = n, a = s.theme, r = (g, $) => `${i + e * g} ${o + t * $}`, l = a.headStyle, c = !["rounded", "label"].includes(l), d = `data-part="head" data-style="${l}" fill="${E(n.fill)}" stroke="${E(n.stroke)}" stroke-opacity="${c ? 0.4 : 1}" stroke-width="${c ? Math.max(1, a.lineWidth * 0.65) : a.lineWidth}" stroke-linejoin="round"`;
  let h = "", u = "";
  if (l === "fish" ? u = `M${r(0.11, 0.12)} C${r(0.23, 0.035)} ${r(0.65, 0.12)} ${r(0.9, 0.36)} Q${r(0.975, 0.44)} ${r(0.985, 0.52)} C${r(0.76, 0.72)} ${r(0.38, 0.955)} ${r(0.13, 0.92)} Q${r(0.045, 0.91)} ${r(0.065, 0.8)} C${r(0.13, 0.61)} ${r(0.13, 0.4)} ${r(0.065, 0.23)} Q${r(0.045, 0.16)} ${r(0.11, 0.12)} Z` : l === "slim" ? u = `M${r(0.075, 0.5)} C${r(0.075, 0.25)} ${r(0.29, 0.12)} ${r(0.56, 0.13)} C${r(0.8, 0.14)} ${r(0.965, 0.32)} ${r(0.98, 0.5)} C${r(0.965, 0.68)} ${r(0.8, 0.86)} ${r(0.56, 0.87)} C${r(0.29, 0.88)} ${r(0.075, 0.75)} ${r(0.075, 0.5)} Z` : l === "shark" ? u = `M${r(0.085, 0.085)} C${r(0.31, 0.025)} ${r(0.76, 0.12)} ${r(0.98, 0.43)} L${r(0.74, 0.5)} Q${r(0.83, 0.58)} ${r(0.935, 0.61)} C${r(0.745, 0.845)} ${r(0.43, 0.96)} ${r(0.095, 0.935)} Q${r(0.17, 0.5)} ${r(0.085, 0.085)} Z` : l === "roundfish" ? u = `M${r(0.13, 0.045)} C${r(0.37, 0.065)} ${r(0.745, 0.21)} ${r(0.955, 0.42)} Q${r(1, 0.5)} ${r(0.955, 0.58)} C${r(0.745, 0.79)} ${r(0.37, 0.935)} ${r(0.13, 0.955)} Q${r(0.055, 0.96)} ${r(0.055, 0.865)} L${r(0.055, 0.135)} Q${r(0.055, 0.04)} ${r(0.13, 0.045)} Z` : l === "carp" ? u = `M${r(0.075, 0.5)} C${r(0.075, 0.225)} ${r(0.225, 0.055)} ${r(0.44, 0.055)} C${r(0.67, 0.055)} ${r(0.88, 0.29)} ${r(0.975, 0.455)} Q${r(1, 0.5)} ${r(0.975, 0.545)} C${r(0.88, 0.71)} ${r(0.67, 0.945)} ${r(0.44, 0.945)} C${r(0.225, 0.945)} ${r(0.075, 0.775)} ${r(0.075, 0.5)} Z` : l === "sunfish" ? u = `M${r(0.1, 0.055)} C${r(0.43, 0.015)} ${r(0.76, 0.16)} ${r(0.98, 0.395)} L${r(0.65, 0.505)} Q${r(0.76, 0.6)} ${r(0.915, 0.65)} C${r(0.73, 0.865)} ${r(0.45, 0.98)} ${r(0.105, 0.945)} Q${r(0.2, 0.5)} ${r(0.1, 0.055)} Z` : l === "triangle" ? u = `M${r(0.12, 0.06)} L${r(0.965, 0.465)} Q${r(1, 0.5)} ${r(0.965, 0.535)} L${r(0.12, 0.94)} Q${r(0.075, 0.965)} ${r(0.075, 0.91)} L${r(0.075, 0.09)} Q${r(0.075, 0.035)} ${r(0.12, 0.06)} Z` : l === "rounded" ? h = zt(n, Math.min(t / 2, 38)) : h = zt(n), c) {
    let g = "";
    const $ = l === "shark" || l === "sunfish";
    if (l === "fish" || l === "slim" || $ || l === "carp") {
      const w = i + e * ($ ? 0.4 : l === "slim" ? 0.84 : 0.67), f = o + t * (l === "slim" ? 0.32 : 0.25);
      g += Nt(
        w,
        f,
        l === "slim" ? 3.2 : 4,
        `data-feature="eye" fill="${E(n.stroke)}" stroke="none" opacity=".75"`
      );
    }
    ["triangle", "roundfish"].includes(l) || (g += V(
      `M${r(0.15, 0.3)} C${r(0.12, 0.41)} ${r(0.12, 0.59)} ${r(0.15, 0.7)}`,
      `data-feature="gill" fill="none" stroke="${E(n.stroke)}" stroke-width="1.2" stroke-opacity=".27" stroke-linecap="round"`
    )), l === "slim" && (g += V(
      `M${r(0.915, 0.58)} Q${r(0.946, 0.59)} ${r(0.97, 0.55)}`,
      `data-feature="mouth" fill="none" stroke="${E(n.stroke)}" stroke-width="1" stroke-opacity=".5" stroke-linecap="round"`
    )), h = V(u, `data-feature="silhouette"${$ ? ' data-mouth="notch"' : ""}`) + g;
  }
  return `<g ${d}${kt(n.node)}>${h}</g>`;
}
function Ce(n, s) {
  const { theme: i } = s, o = n.x1, e = n.y1;
  let t = "";
  if (i.tailStyle === "fork")
    t = V(
      `M${o} ${e - 7} C${o - 18} ${e - 17} ${o - 40} ${e - 34} 15 ${e - 34} Q23 ${e - 13} 35 ${e} Q23 ${e + 13} 15 ${e + 34} C${o - 40} ${e + 34} ${o - 18} ${e + 17} ${o} ${e + 7} Z`
    ), t += V(
      `M${o - 4} ${e - 3} L26 ${e - 26} M${o - 4} ${e + 3} L26 ${e + 26}`,
      'fill="none" opacity=".35"'
    );
  else if (i.tailStyle === "fan") {
    t = V(
      `M${o} ${e - 6} Q45 ${e - 20} 23 ${e - 35} Q5 ${e} 23 ${e + 35} Q45 ${e + 20} ${o} ${e + 6} Z`
    );
    for (const a of [-23, -11, 0, 11, 23])
      t += V(`M${o - 3} ${e} L21 ${e + a}`, 'fill="none" opacity=".3"');
  } else i.tailStyle === "crescent" ? (t = V(
    `M${o} ${e - 6} Q40 ${e - 10} 15 ${e - 38} Q32 ${e} 15 ${e + 38} Q40 ${e + 10} ${o} ${e + 6} Z`
  ), t += V(`M${o - 6} ${e} H37`, 'fill="none" opacity=".3"')) : t = V(`M28 ${e - 18} L${o} ${e} L28 ${e + 18}`, 'fill="none"');
  return `<g data-part="tail" data-style="${i.tailStyle}" fill="${E(i.headBackground)}" stroke="${E(i.spineColor)}" stroke-width="${i.lineWidth}" stroke-linecap="round" stroke-linejoin="round">${t}</g>`;
}
function ve(n, s) {
  const { x1: i, x2: o, y1: e } = n, { theme: t } = s, a = o - i, r = Math.max(4, t.lineWidth * 2.2);
  let l = "";
  if (t.spineStyle === "tapered")
    l = V(
      `M${i} ${e} C${i + a * 0.25} ${e - r} ${o - a * 0.2} ${e - r} ${o} ${e - 2} L${o} ${e + 2} C${o - a * 0.2} ${e + r} ${i + a * 0.25} ${e + r} ${i} ${e} Z`,
      `fill="${E(t.spineColor)}" stroke="none" opacity=".85"`
    ), l += V(
      `M${i + 20} ${e} H${o}`,
      `fill="none" stroke-width="${Math.max(0.6, t.lineWidth * 0.4)}"`
    );
  else if (t.spineStyle === "vertebrae") {
    l = V(`M${i} ${e} H${o}`, `stroke-width="${t.lineWidth}"`);
    const c = Math.min(80, Math.floor(a / 27)), d = a / Math.max(1, c);
    for (let h = 1; h < c; h++) {
      const u = i + d * h, g = Math.min(6, d * 0.22);
      l += V(
        `M${u - g} ${e - r} Q${u} ${e - r - 2} ${u + g} ${e - r} Q${u + g - 2} ${e} ${u + g} ${e + r} Q${u} ${e + r + 2} ${u - g} ${e + r} Q${u - g + 2} ${e} ${u - g} ${e - r} Z`,
        `fill="${E(t.headBackground)}" stroke-width="${t.lineWidth * 0.65}"`
      );
    }
  } else t.spineStyle === "double" ? l = V(
    `M${i} ${e} Q${i} ${e - r} ${i + 10} ${e - r} H${o} M${i} ${e} Q${i} ${e + r} ${i + 10} ${e + r} H${o}`,
    `fill="none" stroke-width="${t.lineWidth * 0.8}"`
  ) : l = `<line x1="${i}" y1="${e}" x2="${o}" y2="${e}" stroke-width="${n.width}"/>`;
  return `<g data-part="spine" data-style="${t.spineStyle}" stroke="${E(t.spineColor)}" stroke-linecap="round" fill="none">${l}</g>`;
}
function Ee(n, s) {
  const { x1: i, y1: o, x2: e, y2: t, width: a } = n, { theme: r } = s, l = le(i, o, e, t, 0.5, r.boneStyle);
  let c = "";
  if (r.boneStyle === "curved")
    c = V(
      `M${i} ${o} Q${(i + e) / 2 + 30} ${(o + t) / 2} ${e} ${t}`,
      `fill="none" stroke-width="${a}"`
    );
  else if (r.boneStyle === "tapered") {
    const d = Math.hypot(e - i, t - o), h = Math.max(2.5, a * 1.5), u = -(t - o) / d * h, g = (e - i) / d * h;
    c = V(
      `M${i + u} ${o + g} Q${(i + e) / 2 + u * 0.45} ${(o + t) / 2 + g * 0.45} ${e} ${t} Q${(i + e) / 2 - u * 0.45} ${(o + t) / 2 - g * 0.45} ${i - u} ${o - g} Z`,
      `fill="${E(n.color)}" stroke="none" opacity=".8"`
    );
  } else r.boneStyle === "jointed" ? (c = V(
    `M${i} ${o} L${l.x} ${l.y} L${e} ${t}`,
    `fill="none" stroke-width="${a}"`
  ), c += Nt(
    l.x,
    l.y,
    Math.max(3, a * 1.6),
    `fill="${E(r.background)}" stroke-width="${a * 0.8}"`
  )) : c = `<line x1="${i}" y1="${o}" x2="${e}" y2="${t}" stroke-width="${a}"/>`;
  return r.boneStyle !== "straight" && (c += Nt(
    i,
    o,
    Math.max(3, a * 1.7),
    `fill="${E(r.background)}" stroke-width="${a * 0.8}"`
  )), `<g data-part="bone" data-style="${r.boneStyle}" stroke="${E(n.color)}" stroke-linecap="round" stroke-linejoin="round"${kt(n.node)}>${c}</g>`;
}
function ze(n, s) {
  const { x: i, y: o, width: e, height: t } = n, { theme: a } = s;
  let r = "", l = n.fill;
  if (a.categoryStyle === "fin") {
    const d = i + e * 0.5;
    r = n.direction === -1 ? V(
      `M${i + 18} ${o} H${i + e - 18} Q${i + e} ${o} ${i + e} ${o + 14} V${o + t - 24} Q${i + e} ${o + t - 12} ${i + e - 14} ${o + t - 12} H${d + 18} L${d} ${o + t} L${d - 18} ${o + t - 12} H${i + 14} Q${i} ${o + t - 12} ${i} ${o + t - 24} V${o + 14} Q${i} ${o} ${i + 18} ${o} Z`
    ) : V(
      `M${d} ${o} L${d + 18} ${o + 12} H${i + e - 14} Q${i + e} ${o + 12} ${i + e} ${o + 24} V${o + t - 14} Q${i + e} ${o + t} ${i + e - 18} ${o + t} H${i + 18} Q${i} ${o + t} ${i} ${o + t - 14} V${o + 24} Q${i} ${o + 12} ${i + 14} ${o + 12} H${d - 18} Z`
    );
  } else a.categoryStyle === "pill" ? r = zt(n, Math.min(t / 2, 28)) : a.categoryStyle === "ribbon" ? r = V(
    `M${i} ${o} H${i + e} L${i + e - 12} ${o + t / 2} L${i + e} ${o + t} H${i} L${i + 12} ${o + t / 2} Z`
  ) : r = zt(n);
  const c = a.categoryStyle === "outline" ? "" : `<g fill="${E(n.stroke)}" fill-opacity=".1" stroke="none">${r}</g>`;
  return `<g data-part="category" data-style="${a.categoryStyle}" fill="${E(l)}" stroke="${E(n.stroke)}" stroke-width="${a.lineWidth * 0.75}" stroke-linejoin="round"${kt(n.node)}>${r}${c}</g>`;
}
function We(n) {
  const s = n.lines.find((t) => t.kind === "spine"), i = n.lines.filter((t) => t.kind === "bone").map((t) => Ee(t, n)).join(""), o = n.lines.filter((t) => t.kind === "cause" || t.kind === "connector").map((t) => {
    const a = `<line x1="${t.x1}" y1="${t.y1}" x2="${t.x2}" y2="${t.y2}" stroke="${E(t.color)}" stroke-width="${t.width}" opacity="${t.opacity}" stroke-linecap="round"/>`, r = t.kind === "cause" && n.theme.causeStyle === "dot" ? Nt(t.x1, t.y1, 2.4, `fill="${E(t.color)}"`) : "";
    return `<g data-part="${t.kind}"${t.kind === "cause" ? ` data-style="${n.theme.causeStyle}"` : ""}${kt(t.node)}>${a}${r}</g>`;
  }).join(""), e = n.boxes.map(
    (t) => t.kind === "head" ? Me(t, n) : t.kind === "category" ? ze(t, n) : `<g data-part="cause-card" fill="${E(t.fill)}" stroke="${E(t.stroke)}" stroke-opacity=".4" stroke-width=".8"${kt(t.node)}>${zt(t)}</g>`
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
    (c) => `<text x="${c.x}" y="${c.y}" fill="${E(c.color)}" font-size="${c.size}" font-weight="${c.weight}" text-anchor="${c.anchor}"${kt(c.node)}>${c.lines.map((d, h) => `<tspan x="${c.x}" dy="${h === 0 ? 0 : c.size * 1.4}">${E(d)}</tspan>`).join("")}</text>`
  ).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${e}" height="${t}" viewBox="0 0 ${e} ${t}" role="img" aria-label="${E(n.label)}" style="display:block;max-width:100%;height:auto;max-height:100%" font-family="${E(a.fontFamily)}"><title>${E(n.label)} — 鱼骨图</title><rect data-background="true" width="${e}" height="${t}" fill="${E(a.background)}"/>${He(o)}${r}${l}</svg>`;
}
async function Zt(n, s = {}) {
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
    const $ = `image/${i}`, w = await new Promise(
      (f, m) => u.toBlob(
        (M) => M ? f(M) : m(new Error("图片编码失败")),
        $,
        e
      )
    );
    if (w.type !== $)
      throw new Error(`当前浏览器不支持 ${i.toUpperCase()} 编码，请选择 PNG 或 SVG`);
    return w;
  } finally {
    URL.revokeObjectURL(d);
  }
}
async function ce(n, s = {}) {
  if (typeof document > "u") throw new Error("下载需要浏览器环境");
  const i = await Zt(n, s), o = URL.createObjectURL(i), e = document.createElement("a"), t = (s.filename ?? "fishbone").replace(/[<>:"/\\|?*\u0000-\u001f]/g, "-").replace(/\.(png|jpe?g|webp|svg)$/i, "") || "fishbone";
  e.href = o, e.download = `${t}.${s.format ?? "png"}`, document.body.append(e), e.click(), e.remove(), setTimeout(() => URL.revokeObjectURL(o), 1e3);
}
const Lt = { x: 0, y: 0 };
function Ae(n, s) {
  const i = Et(null), o = ie({ ...Lt, scale: 1 }), e = Et(!1);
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
    function u(x) {
      const H = d.getBoundingClientRect();
      return {
        x: x.clientX - H.left - H.width / 2,
        y: x.clientY - H.top - H.height / 2
      };
    }
    function g() {
      const [x, H] = h.values();
      return H ? {
        x: (x.x + H.x) / 2,
        y: (x.y + H.y) / 2,
        distance: Math.hypot(x.x - H.x, x.y - H.y)
      } : { ...x, distance: 0 };
    }
    function $(x) {
      if (!(x.button !== 0 || h.size >= 2)) {
        x.preventDefault(), h.set(x.pointerId, u(x)), e.value = !0;
        try {
          d.setPointerCapture(x.pointerId);
        } catch {
        }
      }
    }
    function w(x) {
      h.delete(x) && (e.value = h.size > 0, d.hasPointerCapture?.(x) && d.releasePointerCapture(x));
    }
    function f(x) {
      w(x.pointerId);
    }
    function m(x) {
      d.hasPointerCapture?.(x.pointerId) || f(x);
    }
    function M(x) {
      if (!h.has(x.pointerId)) return;
      if (x.pointerType === "mouse" && !(x.buttons & 1)) return f(x);
      const H = g();
      h.set(x.pointerId, u(x));
      const D = g(), Y = H.distance ? D.distance / H.distance : 1;
      a(H, D, o.value.scale * Y);
    }
    function C(x) {
      if (!x.deltaX && !x.deltaY) return;
      x.preventDefault();
      const H = x.deltaMode === 1 ? 16 : x.deltaMode === 2 ? d.clientHeight : 1;
      if (x.shiftKey || Math.abs(x.deltaX) > Math.abs(x.deltaY))
        t({
          ...o.value,
          x: o.value.x - (x.deltaX || x.deltaY) * H,
          y: o.value.y - (x.shiftKey ? 0 : x.deltaY * H)
        });
      else {
        const D = u(x);
        a(D, D, o.value.scale * 1.15 ** (-x.deltaY * H / 100));
      }
    }
    const z = new AbortController(), A = { signal: z.signal };
    return d.addEventListener("pointerdown", $, A), d.addEventListener("pointermove", M, A), d.addEventListener("pointerup", f, A), d.addEventListener("pointercancel", f, A), d.addEventListener("pointerleave", m, A), d.addEventListener("lostpointercapture", f, A), d.addEventListener("wheel", C, { ...A, passive: !1 }), d.addEventListener("dblclick", l, A), () => {
      z.abort();
      for (const x of h.keys()) w(x);
    };
  }
  return jt([i, n], ([d, h], u, g) => {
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
    const o = n, e = i, t = _t(() => {
      try {
        const S = Le(o.data, o.preset, o.theme), F = o.theme.background ?? Rt[o.preset].background;
        return { svg: S, background: F === "none" || F === "transparent" ? void 0 : F, error: null };
      } catch (S) {
        return { svg: "", error: S instanceof Error ? S : new Error(String(S)) };
      }
    });
    jt(
      () => t.value.error,
      (S) => {
        S && e("error", S);
      },
      { immediate: !0 }
    );
    const a = _t(() => o.interactive && !t.value.error), { viewport: r, view: l, dragging: c, resetView: d, zoomTo: h } = Ae(
      a,
      (S) => e("view-change", S)
    ), u = Et(!1), g = /* @__PURE__ */ new Set();
    let $ = null, w = null;
    function f(S) {
      return S instanceof Element ? S.closest("[data-node-path]") : null;
    }
    function m(S) {
      const F = S.getAttribute("data-node-path") ?? "", T = F ? F.split(".").map(Number) : [];
      if (T.some((p) => !Number.isInteger(p) || p < 0)) return null;
      let _ = o.data, v = null;
      for (const p of T)
        if (v = _ ?? null, _ = _?.children?.[p], !_) return null;
      const W = T.length === 0 ? "head" : T.length === 1 ? "category" : "cause";
      return {
        node: _,
        id: _.id,
        label: _.label,
        path: T,
        role: W,
        depth: T.length,
        level: T.length + 1,
        parent: v,
        category: T.length ? o.data.children?.[T[0]] ?? null : null
      };
    }
    function M(S) {
      S.button === 0 && (w = null, g.add(S.pointerId), $ = g.size === 1 ? { x: S.clientX, y: S.clientY, element: f(S.target) } : null);
    }
    function C(S) {
      $ && Math.hypot(S.clientX - $.x, S.clientY - $.y) > 5 && ($ = null);
    }
    function z(S) {
      g.has(S.pointerId) && C(S), u.value = !c.value && !g.size && !!f(S.target);
    }
    function A(S) {
      u.value = !1, !(S.type === "pointerleave" && r.value?.hasPointerCapture?.(S.pointerId)) && g.delete(S.pointerId) && (C(S), w = {
        id: S.pointerId,
        element: S.type === "pointerup" ? $?.element ?? null : null,
        time: S.timeStamp
      }, $ = null);
    }
    function x(S) {
      const F = w;
      if (w = null, g.size || S.button !== 0) return;
      const T = F && Math.abs(S.timeStamp - F.time) < 400 && (!("pointerId" in S) || S.pointerId === F.id);
      if (T && !F.element) return;
      const _ = f(S.target) ?? (T ? F.element : null);
      if (!_ || !r.value?.contains(_)) return;
      const v = m(_);
      v && (e("node-click", v), o.nodeClick?.(v));
    }
    function H() {
      if (t.value.error) throw t.value.error;
      return t.value.svg;
    }
    async function D(S) {
      try {
        const F = await Zt(H(), S);
        return e("exported", F), F;
      } catch (F) {
        throw e("error", F), F;
      }
    }
    async function Y(S) {
      try {
        await ce(H(), S);
      } catch (F) {
        throw e("error", F), F;
      }
    }
    return s({ getSvg: H, exportImage: D, download: Y, resetView: d, zoomTo: h }), (S, F) => (pt(), $t("div", {
      ref_key: "viewport",
      ref: r,
      class: "fishbone-diagram",
      style: Tt([
        { "min-width": "0", "min-height": "0", overflow: "hidden" },
        a.value && St(r) ? {
          backgroundColor: t.value.background,
          cursor: St(c) ? "grabbing" : u.value ? "pointer" : "grab",
          touchAction: "none",
          userSelect: "none"
        } : u.value ? { cursor: "pointer" } : void 0
      ]),
      onPointerdown: M,
      onPointermove: z,
      onPointerup: A,
      onPointercancel: A,
      onPointerleave: A,
      onLostpointercapture: A,
      onClick: x
    }, [
      t.value.error ? (pt(), $t("div", Fe, se(t.value.error.message), 1)) : (pt(), $t("div", {
        key: 1,
        class: "fishbone-canvas",
        style: Tt([{ display: "flex", "align-items": "center", "justify-content": "center", width: "100%", height: "100%", "transform-origin": "center center" }, {
          transform: a.value ? `translate(${St(l).x}px, ${St(l).y}px) scale(${St(l).scale})` : void 0
        }]),
        innerHTML: t.value.svg
      }, null, 12, Pe))
    ], 36));
  }
}), je = /([A-Za-z0-9_]+(?:[./-][A-Za-z0-9_]+)*|.)([)）\]】〕〉》」』｝”’，。、；：！？!?,.;:]*)/gsu;
function ht(n, s, i) {
  return n.split(/\r\n?|\n/).flatMap((o) => {
    const e = [];
    let t = "";
    const a = (r) => {
      t && nt(t + r, i) > s && (e.push(t), t = ""), t += r;
    };
    for (const r of o.matchAll(je)) {
      const l = r[0];
      if (nt(l, i) <= s) {
        a(l);
        continue;
      }
      const c = Array.from(r[1]), d = c.pop() + r[2];
      for (const h of c) a(h);
      if (nt(d, i) <= s) a(d);
      else for (const h of d) a(h);
    }
    return e.push(t), e;
  });
}
const bt = (n) => `${n.x} ${n.y}`, Jt = (n, s, i) => n > Math.min(s, i) + 0.01 && n < Math.max(s, i) - 0.01;
function Te(n, s) {
  const { edges: i, nodes: o, regions: e, options: t } = n, a = i.map(({ points: h }) => ({
    data: h.map((u, g) => `${g ? "L" : "M"}${bt(u)}`).join(" "),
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
      const w = h[$ - 1], f = h[$], m = { owner: u, a: w, b: f, horizontal: w.y === f.y, hits: [] };
      if (g.push(m), m.horizontal ? w.x === f.x : w.x !== f.x) continue;
      for (const C of m.horizontal ? c : l) {
        if (C.owner === u) continue;
        const z = m.horizontal ? m : C, A = m.horizontal ? C : m;
        if (!Jt(A.a.x, z.a.x, z.b.x) || !Jt(z.a.y, A.a.y, A.b.y)) continue;
        const x = m.horizontal ? Math.abs(A.a.x - w.x) : Math.abs(z.a.y - w.y);
        m.hits.push({ distance: x, under: C });
      }
      (m.horizontal ? l : c).push(m);
    }
    return g;
  }).forEach((h, u) => {
    if (!h.some(($) => $.hits.length)) return;
    const g = [`M${bt(h[0].a)}`];
    for (const $ of h)
      Re(g, $, a, n, r), g.push(`L${bt($.b)}`);
    a[u].data = g.join(" ");
  }), a;
}
function Re(n, s, i, o, e) {
  const { a: t, b: a, horizontal: r, owner: l, hits: c } = s;
  if (!c.length) return;
  const d = o.edges[l].style.lineWidth, h = Math.sign(a.x - t.x), u = Math.sign(a.y - t.y), g = Math.hypot(a.x - t.x, a.y - t.y), $ = (m) => ({ x: t.x + h * m, y: t.y + u * m }), w = c.reduce(
    (m, M) => Math.max(m, o.edges[M.under.owner].style.lineWidth + 2),
    Math.max(6, d + 2)
  ), f = [];
  for (const m of c.sort((M, C) => M.distance - C.distance)) {
    const M = f.at(-1);
    M && m.distance - M.at(-1).distance < w * 2 + 2 ? M.push(m) : f.push([m]);
  }
  for (const m of f) {
    const M = m[0].distance, C = m.at(-1).distance, z = Math.min(w, M - 1, g - C - 1), A = d / 2 + 1.5;
    if (m.some(({ under: Y }) => z < A + o.edges[Y.owner].style.lineWidth / 2))
      continue;
    const x = $(M - z), H = $(C + z), D = (C - M) / 2 + z;
    for (const Y of [1, 0]) {
      const S = Y ? -1 : 1, F = x.x - u * S * z, T = x.y + h * S * z, _ = Math.min(x.x, H.x, F) - A, v = Math.max(x.x, H.x, F) + A, W = Math.min(x.y, H.y, T) - A, p = Math.max(x.y, H.y, T) + A;
      if (e.some(
        (b) => b.x < v && b.x + b.width > _ && b.y < p && b.y + b.height > W
      ))
        continue;
      const k = `A${D} ${z} ${r ? 0 : 90} 0 ${Y} ${bt(H)}`;
      n.push(`L${bt(x)} ${k}`);
      for (const b of new Set(m.map((L) => L.under.owner)))
        i[b].masks.push({ data: `M${bt(x)} ${k}`, width: d + 3 });
      break;
    }
  }
}
const te = { width: 24, height: 24 }, Ne = {
  activity: void 0,
  decision: { width: 32, height: 44 },
  start: te,
  end: te
}, Qt = 10, Xt = {
  activity: ["#ffe8d0", "#fff3e6", "#fffefe"],
  decision: ["#97d077", "#b9e0a3", "#dff1d4"]
}, gt = {
  fill: Xt.activity[1],
  stroke: "#808080",
  textColor: "#333333",
  fontFamily: "Microsoft YaHei, PingFang SC, Noto Sans CJK SC, Arial, sans-serif",
  fontSize: 14,
  fontWeight: 400,
  lineWidth: 1,
  radius: 3
}, At = { ...gt, textColor: "#555555" }, Qe = {
  background: "#ffffff",
  fontFamily: gt.fontFamily,
  fontSize: gt.fontSize,
  activity: gt,
  decision: { ...At, fill: Xt.decision[1], stroke: "#7f9a70" },
  start: { ...At, fill: "#4d4d4d", stroke: "#4d4d4d" },
  end: { ...At, fill: "#67ab9f", stroke: "#b3b3b3", lineWidth: 1.5 },
  region: {
    fill: "#ffe8d0",
    stroke: gt.stroke,
    titleColor: gt.textColor,
    textColor: At.textColor
  },
  edge: {
    stroke: "#262626",
    textColor: gt.textColor,
    lineWidth: 1,
    dashed: !1,
    arrow: !0
  }
};
function Be(n, s) {
  const i = s.replace(/[^A-Za-z0-9_-]/g, "") || "uis-flow", o = Object.entries(Xt).map(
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
const Bt = "yunlong", Ct = (n, s, i, o) => ({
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
    const s = Rt[n], i = ee[n], o = n === "midnight";
    return [
      n,
      {
        background: s.background,
        fontFamily: s.fontFamily,
        fontSize: 15,
        activity: Ct(i[0], i[1], i[2], s.fontFamily),
        decision: Ct(i[3], i[4], i[5], s.fontFamily),
        start: Ct(
          o ? "#1c6f61" : "#148b78",
          o ? "#6cc9ad" : "#148b78",
          s.textColor,
          s.fontFamily
        ),
        end: Ct(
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
), xt = {
  ...Ct("#ffffff", "#2d3142", "#2d3142", '"Microsoft YaHei", sans-serif'),
  fontSize: 14,
  lineWidth: 1.2,
  radius: 6
}, Ge = {
  background: "#ffffff",
  fontFamily: xt.fontFamily,
  fontSize: xt.fontSize,
  activity: xt,
  decision: { ...xt, fill: "#f0f2f5" },
  start: { ...xt, fill: "#2d3142" },
  end: { ...xt, fill: "#2d3142" },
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
function It(n, s) {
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
function _e(n = Bt, s = {}) {
  const i = Oe[n];
  if (!i) throw new Error(`未知流程图主题：${n}`);
  if (!s || typeof s != "object" || Array.isArray(s))
    throw new Error("theme 必须为对象");
  const o = Xe(i);
  for (const [e, t] of Object.entries(s))
    if (t !== void 0)
      if (["activity", "decision", "start", "end", "region", "edge"].includes(e))
        It(t, e === "region" ? "region" : e === "edge" ? "edge" : "shape"), Object.assign(o[e], Ut(t));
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
function Ut(n) {
  return Object.fromEntries(Object.entries(n).filter(([, s]) => s !== void 0));
}
function Vt(n, s) {
  return s ? { ...n, ...Ut(s) } : { ...n };
}
function De(n) {
  const s = n.trim().toLowerCase(), i = /^#([\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/.exec(s)?.[1], o = i ? (i.length <= 4 ? i.replace(/./g, "$&$&") : i).match(/../g).map((t) => parseInt(t, 16)) : /^rgba?\(/.test(s) ? s.match(/[\d.]+%?/g)?.map((t) => parseFloat(t) * (t.endsWith("%") ? 2.55 : 1)) : void 0;
  return !o || o.length < 3 ? s === "black" ? "#ffffff" : "#2d3142" : o[0] * 0.299 + o[1] * 0.587 + o[2] * 0.114 < 128 ? "#ffffff" : "#2d3142";
}
function Ze(n, s, i, o, e) {
  const t = n.type, a = Vt(s[t], n.style);
  if (qt(t, e) !== "pill") return a;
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
function qt(n, s) {
  if (n === "start") return s.startShape;
  if (n === "end") return s.endShape;
}
function Ve(n = {}) {
  if (!n || typeof n != "object" || Array.isArray(n))
    throw new Error("布局参数必须为对象");
  const s = { ...Ue, ...Ut(n) }, i = {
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
const Ot = { nodes: 200, edges: 400, regions: 30, labelLength: 120 }, qe = ["auto", "top", "right", "bottom", "left"];
function Ft(n, s) {
  if (!n || typeof n != "object" || Array.isArray(n))
    throw new Error(`${s} 必须为对象`);
}
function Mt(n, s, i = !1) {
  if (!(n === void 0 && i) && (typeof n != "string" || !n.trim() || Array.from(n).length > 120))
    throw new Error(`${s} 必须是 1–120 字符的非空字符串`);
}
function wt(n, s) {
  if (typeof n != "string" || !n.trim() || n.length > 100)
    throw new Error(`${s} 必须是 1–100 字符的 ID`);
}
function Ke(n) {
  if (Ft(n, "data"), n.version !== 1) throw new Error("流程图 data.version 必须为 1");
  if (Mt(n.title, "title", !0), !Array.isArray(n.nodes) || n.nodes.length > Ot.nodes)
    throw new Error("nodes 必须是数组，最多 200 个节点");
  if (!Array.isArray(n.edges) || n.edges.length > Ot.edges)
    throw new Error("edges 必须是数组，最多 400 条连线");
  if (n.regions !== void 0 && (!Array.isArray(n.regions) || n.regions.length > Ot.regions))
    throw new Error("regions 必须是数组，最多 30 个区域");
  const s = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), e = /* @__PURE__ */ new Set();
  for (const t of n.regions ?? []) {
    if (Ft(t, "region"), wt(t.id, "region.id"), Mt(t.label, "region.label"), Mt(t.description, "region.description", !0), s.has(t.id)) throw new Error(`区域 ID 重复：${t.id}`);
    s.add(t.id), t.style !== void 0 && It(t.style, "region");
  }
  for (const t of n.nodes) {
    if (Ft(t, "node"), wt(t.id, "node.id"), Mt(t.label, "node.label"), i.has(t.id)) throw new Error(`节点 ID 重复：${t.id}`);
    if (i.add(t.id), !["start", "end", "activity", "decision"].includes(String(t.type)))
      throw new Error(`节点 ${t.id} 的 type 无效`);
    if (t.regionId !== void 0 && (wt(t.regionId, "node.regionId"), !s.has(t.regionId)))
      throw new Error(`节点 ${t.id} 引用了不存在的区域 ${t.regionId}`);
    if (t.type === "start" || t.type === "end") {
      if (e.has(t.type)) throw new Error(`最多支持一个 ${t.type} 节点`);
      if (e.add(t.type), t.regionId !== void 0) throw new Error("开始/结束是全局节点，不设置 regionId");
    }
    if (t.shape !== void 0 && (t.type !== "activity" || !["rectangle", "ellipse"].includes(String(t.shape))))
      throw new Error("shape 仅用于 activity，支持 rectangle / ellipse");
    if (t.order !== void 0 && (typeof t.order != "number" || !Number.isFinite(t.order)))
      throw new Error("node.order 必须是有限数值");
    t.style !== void 0 && It(t.style, "shape");
  }
  for (const t of n.edges) {
    if (Ft(t, "edge"), wt(t.source, "edge.source"), wt(t.target, "edge.target"), Mt(t.label, "edge.label", !0), !i.has(t.source) || !i.has(t.target))
      throw new Error(`连线 ${t.source} → ${t.target} 引用了不存在的节点`);
    if (t.id !== void 0) {
      if (wt(t.id, "edge.id"), o.has(t.id)) throw new Error(`连线 ID 重复：${t.id}`);
      o.add(t.id);
    }
    for (const a of ["sourcePort", "targetPort"])
      if (t[a] !== void 0 && !qe.includes(String(t[a])))
        throw new Error(`${a} 必须是 auto / top / right / bottom / left`);
    if (t.source === t.target && t.sourcePort && t.sourcePort !== "auto" && t.sourcePort === t.targetPort)
      throw new Error("自环连接需使用不同端口，或使用自动端口");
    t.style !== void 0 && It(t.style, "edge");
  }
}
const at = 12;
function Je(n, s) {
  return n.x > s.x - at && n.x < s.x + s.width + at && n.y > s.y - at && n.y < s.y + s.height + at;
}
function Dt(n, s, i, o = 0) {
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
  const l = new Map(n.map((p) => [p.node.id, p])), c = s.map((p) => p.lane ?? p), d = c.map(({ x: p, y: k, width: b }, L) => ({
    x: p,
    y: k,
    width: b,
    height: s[L].headerHeight
  })), h = [...n, ...i], u = /* @__PURE__ */ new Map();
  if (r)
    for (const { source: p, target: k } of o) {
      const b = u.get(p) ?? [];
      b.push(k), u.set(p, b);
    }
  const g = o.map((p) => {
    const k = l.get(p.source), b = l.get(p.target), [L, j] = oo(k, b, p, u);
    return { edge: p, from: oe(k, L), to: oe(b, j) };
  }), $ = /* @__PURE__ */ new Set([12, e - 12]), w = /* @__PURE__ */ new Set([12, t - 12]);
  for (const { x: p } of c.slice(1))
    $.add(p - at), $.add(p + at);
  for (const p of h)
    $.add(p.x - 18), $.add(p.x + p.width + 18), $.add(p.x + p.width / 2), w.add(p.y - 18), w.add(p.y + p.height + 18), w.add(p.y + p.height / 2);
  for (const { from: p, to: k } of g)
    for (const b of [p.stem, k.stem])
      $.add(b.x), w.add(b.y);
  const f = [...$].sort((p, k) => p - k), m = [...w].sort((p, k) => p - k), M = new Map(f.map((p, k) => [p, k])), C = new Map(m.map((p, k) => [p, k])), z = f.length, A = m.length, x = z * A, H = new Uint8Array(x);
  for (let p = 0; p < A; p++)
    for (let k = 0; k < z; k++) {
      const b = { x: f[k], y: m[p] };
      h.some((L) => Je(b, L)) && (H[p * z + k] = 1);
    }
  const D = /* @__PURE__ */ new Map(), Y = /* @__PURE__ */ new Map(), S = new Uint8Array(x);
  function F(p, k) {
    const b = p.y === k.y, L = b ? p.y : p.x, j = b ? Math.min(p.x, k.x) : Math.min(p.y, k.y), I = b ? Math.max(p.x, k.x) : Math.max(p.y, k.y);
    let R = 0;
    for (const N of c) {
      const O = b ? N.y : N.x, G = O + (b ? N.height : N.width), Z = Math.min(Math.abs(L - O), Math.abs(L - G)), X = b ? N.x : N.y, it = X + (b ? N.width : N.height), rt = Math.min(I, it) - Math.max(j, X);
      if (rt <= 0) continue;
      const st = N.y + s[0].headerHeight;
      if (b && L > N.y - at && L < st + 8 || !b && j < st && Z < at || !b && Z < 8) return 1 / 0;
      r && Z < at && (R = Math.max(R, rt * (1 - Z / at)));
    }
    return R;
  }
  const T = (p) => ({
    x: f[p % z],
    y: m[Math.floor(p / z)]
  });
  function _(p) {
    if (D.has(p)) return D.get(p);
    const k = p % z, b = Math.floor(p / z), L = T(p), j = [
      [k - 1, b, 1],
      [k + 1, b, 1],
      [k, b - 1, 2],
      [k, b + 1, 2]
    ], I = [];
    for (const [R, N, O] of j) {
      if (R < 0 || N < 0 || R >= z || N >= A) continue;
      const G = N * z + R, Z = T(G);
      H[G] || h.some((X) => Dt(L, Z, X, at)) || I.push({
        index: G,
        direction: O,
        border: F(L, Z),
        distance: Math.abs(L.x - Z.x) + Math.abs(L.y - Z.y),
        key: `${Math.min(p, G)}:${Math.max(p, G)}`
      });
    }
    return D.set(p, I), I;
  }
  const v = [];
  for (const { edge: p, from: k, to: b } of g) {
    const L = C.get(k.stem.y) * z + M.get(k.stem.x), j = C.get(b.stem.y) * z + M.get(b.stem.x), I = new Float64Array(x * 3).fill(1 / 0), R = new Int32Array(x * 3).fill(-1), N = new no(), O = L * 3;
    I[O] = 0, N.push({ state: O, score: 0 });
    let G = -1;
    for (; ; ) {
      const U = N.pop();
      if (!U) break;
      const B = Math.floor(U.state / 3), tt = U.state % 3, K = T(B), ot = Math.abs(K.x - b.stem.x) + Math.abs(K.y - b.stem.y);
      if (!(U.score > I[U.state] + ot + 1e-3)) {
        if (B === j) {
          G = U.state;
          break;
        }
        for (const et of _(B)) {
          const lt = et.index * 3 + et.direction, ct = I[U.state] + et.distance + (tt && tt !== et.direction ? 22 : 0) + (tt === et.direction && S[B] & 3 - tt ? 60 : 0) + et.border + (Y.get(et.key) ?? 0) * (et.distance * 0.7 + 14);
          if (ct < I[lt]) {
            I[lt] = ct, R[lt] = U.state;
            const dt = T(et.index);
            N.push({
              state: lt,
              score: ct + Math.abs(dt.x - b.stem.x) + Math.abs(dt.y - b.stem.y)
            });
          }
        }
      }
    }
    if (G < 0 && r) return;
    if (G < 0)
      throw new Error(
        `无法为 ${p.source} → ${p.target} 找到避障路径，请增大节点/区域间距或调整连接端口`
      );
    const Z = [];
    let X = G, it = 0;
    for (; X >= 0; ) {
      const U = Math.floor(X / 3), B = X % 3;
      r && B === it && (S[U] = S[U] | B), it = B, Z.push(T(U));
      const tt = R[X];
      if (tt >= 0) {
        const K = Math.floor(tt / 3), ot = `${Math.min(U, K)}:${Math.max(U, K)}`;
        Y.set(ot, (Y.get(ot) ?? 0) + 1);
      }
      X = tt;
    }
    Z.reverse();
    const rt = io([k.boundary, ...Z, b.boundary]), st = Vt(a.edge, p.style);
    v.push({ edge: p, points: rt, style: st });
  }
  const W = [...n, ...d];
  for (const p of v) {
    const { edge: k } = p;
    if (!k.label) continue;
    const b = ht(k.label, 120, 12), L = so(p, b, v, W, e, t, r);
    if (!L) {
      if (r) return;
      throw new Error(
        `连线 ${k.source} → ${k.target} 标注空间不足，请缩短标注或增大布局间距`
      );
    }
    p.label = { ...L, lines: b }, W.push(L);
  }
  return v.forEach(({ points: p }, k) => {
    const { from: b, to: L } = g[k];
    p[0] = b.point, p[p.length - 1] = L.point;
  }), v;
}
function so(n, s, i, o, e, t, a) {
  const r = Math.max(...s.map((u) => nt(u, 12))) + 16, l = s.length * 17 + 8, c = n.points.slice(1).map((u, g) => {
    const $ = n.points[g];
    return { a: $, b: u, length: Math.abs($.x - u.x) + Math.abs($.y - u.y) };
  }).sort((u, g) => g.length - u.length);
  function d(u, g, $, w) {
    const f = {
      x: u.x + (g.x - u.x) * $ - r / 2,
      y: u.y + (g.y - u.y) * $ - l / 2 + w,
      width: r,
      height: l
    };
    if (f.x >= 4 && f.y >= 4 && f.x + f.width <= e - 4 && f.y + f.height <= t - 4 && !o.some((m) => to(f, m)))
      return f;
  }
  function h(u, g) {
    for (const $ of i) {
      const { points: w, style: f } = $, m = w.at(-1);
      if (f.arrow && Dt(m, m, u, 10)) return !1;
      for (let M = 1; M < w.length; M++) {
        const C = w[M - 1], z = w[M];
        if (!($ === n && C === g) && Dt(C, z, u, 5))
          return !1;
      }
    }
    return !0;
  }
  if (a) {
    const u = c.slice(0, 6);
    for (const { a: g, b: $ } of u)
      for (const w of [0.5, 0.3, 0.7, 0.15, 0.85]) {
        const f = d(g, $, w, 0);
        if (f && h(f, g)) return f;
      }
    if (s.length === 1) {
      for (const { a: g, b: $ } of u)
        if (g.y === $.y)
          for (const w of [-l / 2 - 6, l / 2 + 6]) {
            const f = d(g, $, 0.5, w);
            if (f && h(f, g)) return f;
          }
    }
  }
  for (const { a: u, b: g } of c)
    for (const $ of [0.5, 0.3, 0.7])
      for (const w of [0, -l - 6, l + 6]) {
        const f = d(u, g, $, w);
        if (f) return f;
      }
}
function ao(n, s, i, o) {
  const { nodeWidth: e, maxNodeHeight: t } = i, a = qt(n.type, i), r = n.type === "decision", l = a && a !== "pill" || r && o === "yunlong" ? Ne[n.type] : void 0, c = n.shape === "ellipse", d = l || r ? 2 : c ? 1.6 : 1, h = l ? Qt * 2 : a ? 22 : r || c ? 28 : 32, u = l?.height ?? (a ? 44 : r ? 90 : c ? 72 : 64), g = l ? (e - l.width) / 2 - Qt * 2 : e * (r ? 0.47 : c ? 0.68 : 0.8);
  let $ = s.fontSize, w = ht(n.label, g, $);
  const f = () => Math.ceil(Math.max(u, w.length * $ * 1.45 * d + h));
  for (; $ > 10 && (f() > t || l && w.some((C) => nt(C, $) > g)); )
    $ = Math.max(10, $ - 1), w = ht(n.label, g, $);
  const m = Math.max(1, Math.floor((t - h) / ($ * 1.45 * d)));
  if (w.length > m) {
    w = w.slice(0, m);
    let C = w.at(-1);
    for (; C && nt(C + "…", $) > g; )
      C = Array.from(C).slice(0, -1).join("");
    w[w.length - 1] = C + "…";
  }
  const M = Math.min(t, f());
  return { symbol: l, lines: w, height: M, style: { ...s, fontSize: $ } };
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
    const h = l.map(($, w) => {
      let f = 0;
      const m = [], M = [];
      for (let C = 0; C <= c; C++) {
        const z = d[C] + a($, w + C);
        (!C || z < m[C - 1]) && (f = C), M.push(f), m.push(f === C ? z : m[C - 1]);
      }
      return d = m, M;
    });
    let u = c, g = !1;
    for (let $ = l.length - 1; $ >= 0; $--) {
      u = h[$][u];
      const w = l[$];
      w.row !== $ + u && (g = !0, w.row = $ + u);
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
function he(n, s = Bt, i = {}, o = {}) {
  Ke(n);
  const e = _e(s, i), t = Ve(o), a = n.edges.filter((y) => y.label).map((y) => {
    const P = ht(y.label, 120, 12);
    return {
      edge: y,
      height: P.length * 17.4 + 8,
      width: Math.max(...P.map((Q) => nt(Q, 12))) + 16
    };
  }), r = Math.max(0, ...a.map((y) => y.height)), l = Math.max(0, ...a.map((y) => y.width)), c = {
    ...t,
    nodeWidth: Math.min(t.nodeWidth, t.maxNodeWidth),
    rowGap: Math.max(t.rowGap, r + 18),
    columnGap: Math.max(t.columnGap, l + 20),
    regionGap: Math.max(t.regionGap, l - 32)
  }, d = c.terminalPlacement !== "auto", h = d ? n.nodes.find((y) => y.type === "start") : void 0, u = d ? n.nodes.find((y) => y.type === "end") : void 0, g = n.nodes.filter((y) => y !== h && y !== u), $ = n.regions ?? [], w = g.filter((y) => !y.regionId), f = [
    ...w.length ? [{ region: void 0, nodes: w }] : [],
    ...$.map((y) => ({
      region: y,
      nodes: g.filter((P) => P.regionId === y.id)
    }))
  ], m = f.filter((y) => y.nodes.length).map((y) => y.nodes.length).sort((y, P) => y - P), M = m.length ? m[Math.floor((m.length - 1) / 2)] : 1, C = Math.max(
    1,
    Math.min(
      c.maxNodesPerColumn,
      c.balanceRegions ? Math.max(3, M) : c.maxNodesPerColumn
    )
  );
  let z = 0;
  const A = [], x = f.map((y) => {
    const P = lo(y.nodes, n.edges), Q = Math.max(1, Math.ceil(P.length / C)), J = [];
    for (let q = 0; q < Q; q++) {
      const Wt = P.slice(q * C, (q + 1) * C).map((Yt, ut) => ({
        node: Yt,
        column: z,
        row: q % 2 ? C - 1 - ut : ut,
        initialRow: q % 2 ? C - 1 - ut : ut
      }));
      J.push(Wt), A.push(Wt), z++;
    }
    return { ...y, count: Q, cells: J.flat() };
  }), H = Math.max(1, ...A.flat().map((y) => y.row + 1));
  c.optimizeAlignment && co(A, n.edges, H);
  const D = new Map(
    n.nodes.map((y) => [
      y.id,
      ao(
        y,
        Ze(y, e, i, s, c),
        c,
        s
      )
    ])
  ), Y = (y) => D.get(y.id).height, S = Array(H).fill(64);
  for (const y of A.flat())
    S[y.row] = Math.max(S[y.row], Y(y.node));
  let F = 0;
  const T = S.map((y, P) => {
    P && (F += c.rowGap);
    const Q = F + y / 2;
    return F += y, Q;
  }), _ = $.length ? 26 : 0, v = (y) => y * c.nodeWidth + (y - 1) * c.columnGap + _ * 2, W = x.length ? x.reduce((y, P) => y + v(P.count), 0) + (x.length - 1) * c.regionGap : c.nodeWidth, p = W + c.padding * 2, k = n.title && c.showTitle ? ht(n.title, W, 18).length * 26 + 22 : 0, b = Math.max(48, r + 18), L = h ? Y(h) + b : 0, j = c.padding + k + L;
  let I = c.padding;
  const R = [], N = [], O = fe(s, e.fontSize);
  let G = $.length ? 44 : 0;
  for (const y of x)
    if (y.region) {
      const P = v(y.count) - 52;
      G = Math.max(
        G,
        ht(y.region.label, P, O.titleSize).length * O.titleStep + (y.region.description ? ht(y.region.description, P, O.descriptionSize).length * O.descriptionStep : 0) + 28
      );
    }
  const Z = new Map(A.flat().map((y) => [y.node.id, y]));
  let X = $.length ? 28 : 0, it = _;
  for (const { edge: y, height: P } of a) {
    const Q = Z.get(y.source), J = Z.get(y.target);
    if (!Q || !J || Q.row !== J.row) continue;
    const q = P / 2 + 8, yt = T[Q.row];
    X = Math.max(X, q - yt), it = Math.max(it, q - (F - yt));
  }
  const rt = G + X, st = rt + F + it;
  for (const y of x) {
    const P = v(y.count);
    N.push({ cells: y.cells, x: I + _ }), y.region && R.push({
      region: y.region,
      x: I,
      y: j,
      width: P,
      height: st,
      style: Vt(e.region, y.region.style),
      titleLines: ht(y.region.label, P - 52, O.titleSize),
      descriptionLines: y.region.description ? ht(y.region.description, P - 52, O.descriptionSize) : [],
      headerHeight: G,
      columns: y.count
    }), I += P + c.regionGap;
  }
  let U = R[0]?.x ?? 0;
  R.forEach((y, P) => {
    const Q = R[P + 1], J = y.x + y.width, q = Q ? (J + Q.x) / 2 : J;
    y.lane = { x: U, y: y.y, width: q - U, height: y.height }, U = q;
  });
  const B = j + rt, tt = [];
  function K(y, P, Q, J, q) {
    const { height: yt, style: Wt, lines: Yt, symbol: ut } = D.get(y.id), Gt = {
      node: y,
      x: P,
      y: Q,
      width: c.nodeWidth,
      height: yt,
      style: Wt,
      lines: Yt,
      row: J,
      column: q
    };
    ut && (Gt.symbol = {
      x: P + Gt.width / 2 - ut.width / 2,
      y: Q + yt / 2 - ut.height / 2,
      ...ut
    }), tt.push(Gt);
  }
  for (const y of N) {
    const P = y.cells[0]?.column ?? 0;
    for (const Q of y.cells)
      K(
        Q.node,
        y.x + (Q.column - P) * (c.nodeWidth + c.columnGap),
        B + T[Q.row] - Y(Q.node) / 2,
        Q.row,
        Q.column
      );
  }
  const ot = x.length ? j + st : c.padding + k + L, et = c.terminalPlacement === "left" ? c.padding + _ : (p - c.nodeWidth) / 2;
  h && K(h, et, c.padding + k, -1, -1), u && K(u, et, ot + b, H, -1);
  const lt = Math.max(
    180,
    ot + (u ? b + Y(u) : 0) + c.padding
  ), ct = R.map((y) => {
    const { x: P, anchor: Q } = de(y, c.regionHeaderAlign), J = Math.max(
      0,
      ...y.titleLines.map((q) => nt(q, O.titleSize)),
      ...y.descriptionLines.map((q) => nt(q, O.descriptionSize))
    );
    return {
      x: Q === "middle" ? P - J / 2 : Q === "end" ? P - J : P,
      y: (y.lane ?? y).y,
      width: J,
      // A first-row top port stem ends 10px below the header.
      height: y.headerHeight - 4
    };
  }), dt = ro(
    tt,
    R,
    ct,
    n.edges,
    p,
    lt,
    e
  );
  return {
    width: p,
    height: lt,
    nodes: tt,
    regions: R,
    edges: dt,
    theme: e,
    options: c
  };
}
function vt(n, s, i) {
  return n.map((o, e) => `<tspan x="${s}" dy="${e ? i : 0}">${E(o)}</tspan>`).join("");
}
function fo(n, s, i) {
  const { style: o, node: e, lines: t, symbol: a } = n, { x: r, y: l, width: c, height: d } = a ?? n, h = r + c / 2, u = l + d / 2, g = e.type, $ = qt(g, s), w = i && (g === "activity" || g === "decision") ? i.fill(g, o.fill, e.style?.fill) : o.fill, f = `stroke="${E(o.stroke)}" stroke-width="${o.lineWidth}"`, m = `fill="${E(w)}" ${f}${i && !$ ? i.shadow : ""}`;
  let M;
  if (g === "decision")
    M = `<polygon points="${h},${l} ${r + c},${u} ${h},${l + d} ${r},${u}" ${m}/>`;
  else if (a && $ === "dot")
    M = `<circle cx="${h}" cy="${u}" r="${c / 2}" ${m}/>`;
  else if (a && $ === "ring") {
    const H = c / 2 - Math.max(4, o.lineWidth / 2 + 2);
    M = `<circle cx="${h}" cy="${u}" r="${c / 2}" fill="#ffffff" ${f}/><circle cx="${h}" cy="${u}" r="${H}" fill="${E(w)}"/>`;
  } else e.shape === "ellipse" ? M = `<ellipse cx="${h}" cy="${u}" rx="${c / 2}" ry="${d / 2}" ${m}/>` : M = `<rect x="${r}" y="${l}" width="${c}" height="${d}" rx="${$ ? d / 2 : o.radius}" ${m}/>`;
  const C = o.fontSize * 1.45, z = a ? r + c + Qt : h, A = a ? u - Qt - t.length * C + o.fontSize : u - (t.length - 1) * o.fontSize * 0.725 + o.fontSize * 0.35, x = `<text x="${z}" y="${A}" text-anchor="${a ? "start" : "middle"}" fill="${E(o.textColor)}" font-family="${E(o.fontFamily)}" font-size="${o.fontSize}" font-weight="${o.fontWeight}">${vt(t, z, C)}</text>`;
  return `<g data-node-id="${E(e.id)}" data-node-type="${e.type}"><title>${E(e.label)}</title>${M}${x}</g>`;
}
function ho(n, s, i) {
  const { points: o, style: e } = n, t = E(e.stroke);
  let a = "";
  if (e.arrow && o.length > 1) {
    const r = o.at(-1), l = o.at(-2), c = 7 + e.lineWidth, d = Math.sign(r.x - l.x), h = Math.sign(r.y - l.y), u = r.x - d * c, g = r.y - h * c, $ = `${u + h * c * 0.45},${g - d * c * 0.45}`, w = `${u - h * c * 0.45},${g + d * c * 0.45}`, f = s ? e.lineWidth / 2 : 0, m = Math.abs(h) * c * 0.45, M = Math.abs(d) * c * 0.45;
    i.push({
      x: Math.min(r.x, u - m) - f,
      y: Math.min(r.y, g - M) - f,
      width: Math.abs(d) * c + 2 * (m + f),
      height: Math.abs(h) * c + 2 * (M + f)
    }), a = s ? `<polyline points="${$} ${r.x},${r.y} ${w}" fill="none" stroke="${t}" stroke-width="${e.lineWidth}" stroke-linejoin="round" stroke-linecap="round"/>` : `<polygon points="${r.x},${r.y} ${$} ${w}" fill="${t}"/>`;
  }
  return a;
}
function uo(n, s, i, o, e, t) {
  const { style: a } = n, r = E(a.stroke), l = a.dashed ? ` stroke-dasharray="${i ? "4 3" : "6 5"}"` : "";
  return `<g data-edge-source="${E(n.edge.source)}" data-edge-target="${E(n.edge.target)}" data-edge-index="${s}"><path d="${o}"${e} fill="none" stroke="${r}" stroke-width="${a.lineWidth}" stroke-linejoin="round" stroke-linecap="round"${l}/>${t}</g>`;
}
function go(n, s = Bt, i = {}, o = {}, e = "uis-flow") {
  const t = he(n, s, i, o), a = s === "yunlong", r = e.replace(/[^A-Za-z0-9_-]/g, "") || "uis-flow", l = a ? Be(i, r) : void 0, c = n.title ?? "流程图", d = a ? 400 : 600, h = fe(s, t.theme.fontSize), u = [], g = t.regions.map((W, p) => {
    const { x: k, y: b, width: L, height: j } = W.lane ?? W, { x: I, anchor: R } = de(W, t.options.regionHeaderAlign), N = W.titleLines.length * h.titleStep, O = N + W.descriptionLines.length * h.descriptionStep, G = b + (W.headerHeight - O) / 2, Z = G + h.titleStep / 2 + h.titleSize * 0.35, X = G + N + h.descriptionStep / 2 + h.descriptionSize * 0.35, it = `<rect x="${k}" y="${b}" width="${L}" height="${W.headerHeight}" fill="${E(W.style.fill)}"/>`;
    p && u.push(`<path d="M${k} ${b}v${j}" stroke="${E(W.style.stroke)}"/>`);
    const rt = `<text data-region-field="label" x="${I}" y="${Z}" font-size="${h.titleSize}" font-weight="${d}" fill="${E(W.style.titleColor)}">${vt(W.titleLines, I, h.titleStep)}</text>`, st = W.descriptionLines.length ? `<text data-region-field="description" x="${I}" y="${X}" font-size="${h.descriptionSize}" fill="${E(W.style.textColor)}">${vt(W.descriptionLines, I, h.descriptionStep)}</text>` : "";
    return `<g data-region-id="${E(W.region.id)}" text-anchor="${R}">${it}${rt}${st}</g>`;
  }).join("");
  let $ = "";
  const w = t.regions[0], f = t.regions.at(-1);
  if (w && f) {
    const { x: W, y: p, height: k } = w.lane ?? w, b = f.lane ?? f, L = b.x + b.width - W, j = E(w.style.stroke);
    $ = `<g data-swimlane-pool="true">${g}<g fill="none" stroke="${j}" stroke-width="1"><rect x="${W}" y="${p}" width="${L}" height="${k}"/><path d="M${W} ${p + w.headerHeight}h${L}"/>${u.join("")}</g></g>`;
  }
  const m = [], M = t.edges.map((W) => ho(W, a, m)), C = Te(t, m), z = [], A = `x="0" y="0" width="${t.width}" height="${t.height}"`, x = t.edges.map((W, p) => {
    const k = C[p];
    let b = "";
    if (k.masks.length) {
      const L = `${r}-crossing-${p}`, j = k.masks.map(
        ({ data: I, width: R }) => `<path d="${I}" fill="none" stroke="black" stroke-width="${R}"/>`
      ).join("");
      z.push(
        `<mask id="${L}" maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse" ${A}><rect ${A} fill="white"/>${j}</mask>`
      ), b = ` mask="url(#${L})"`;
    }
    return uo(W, p, a, k.data, b, M[p]);
  }).join(""), H = z.length ? `<defs>${z.join("")}</defs>` : "", D = t.nodes.map((W) => fo(W, t.options, l)).join(""), Y = t.edges.map((W, p) => {
    const { label: k } = W;
    if (!k) return "";
    const b = k.x + k.width / 2, L = a ? "" : ` stroke="${E(t.theme.region.stroke)}" stroke-width=".7"`, j = `<rect x="${k.x}" y="${k.y}" width="${k.width}" height="${k.height}" rx="${a ? 4 : 5}" fill="${E(t.theme.background)}"${L}/>`, I = `<text x="${b}" y="${k.y + 16}" font-size="12" text-anchor="middle" fill="${E(W.style.textColor)}">${vt(k.lines, b, 17)}</text>`;
    return `<g data-edge-label="${E(W.edge.label)}" data-edge-index="${p}">${j}${I}</g>`;
  }).join(""), S = t.options.padding, F = n.title && t.options.showTitle ? `<text data-flow-title="true" x="${S}" y="${S + 18}" font-size="18" font-weight="${d}" fill="${E(t.theme.region.titleColor)}">${vt(ht(n.title, t.width - S * 2, 18), S, 26)}</text>` : "", T = a ? ` font-size="${t.theme.fontSize}" font-weight="400"` : "", _ = `<rect data-background="true" width="${t.width}" height="${t.height}" fill="${E(t.theme.background)}"/>`, v = n.nodes.length ? "" : `<text x="${t.width / 2}" y="${t.height / 2}" text-anchor="middle" fill="${E(t.theme.region.textColor)}">暂无节点，请添加活动或判断</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${t.width}" height="${t.height}" viewBox="0 0 ${t.width} ${t.height}" role="img" aria-label="${E(c)}" style="display:block;max-width:100%;height:auto" font-family="${E(t.theme.fontFamily)}"${T}><title>${E(c)} — 流程图</title>${l?.defs ?? ""}${H}${_}${F}${$}${x}${D}${Y}${v}</svg>`;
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
    preset: { default: Bt },
    theme: { default: () => ({}) },
    options: { default: () => ({}) },
    editable: { type: Boolean }
  },
  emits: ["error", "exported", "update:data"],
  setup(n, { expose: s, emit: i }) {
    const o = n, e = i, t = `uis-flow-${ue()}`, a = _t(() => {
      try {
        return {
          svg: go(o.data, o.preset, o.theme, o.options, t),
          error: null
        };
      } catch (f) {
        return { svg: "", error: f instanceof Error ? f : new Error(String(f)) };
      }
    });
    jt(
      () => a.value.error,
      (f) => {
        f && e("error", f);
      },
      { immediate: !0 }
    );
    const r = Et(null), l = Et(""), c = ie();
    jt(
      [() => o.editable, () => o.data, () => a.value.svg],
      () => {
        c.value = void 0;
      }
    );
    async function d(f) {
      if (!o.editable || !(f.target instanceof Element) || !(f.currentTarget instanceof HTMLElement)) return;
      const m = po(f.target, o.data);
      if (!m) return;
      const M = f.currentTarget.getBoundingClientRect(), C = m.element.getBoundingClientRect(), z = m.element.hasAttribute("data-edge-source"), A = (z ? f.clientX : C.left + C.width / 2) - M.left, x = (z ? f.clientY : C.top + C.height / 2) - M.top, H = Math.min(240, Math.max(0, M.width - 8)), D = Math.max(4, Math.min(A - H / 2, M.width - H - 4)), Y = Math.max(2, Math.min(x - 26, M.height - 54));
      l.value = m.text, c.value = { label: m.label, text: m.text, apply: m.apply, left: D, top: Y, width: H }, await ye(), r.value?.focus({ preventScroll: !0 }), r.value?.select();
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
        const m = await Zt(g(), f);
        return e("exported", m), m;
      } catch (m) {
        throw e("error", m), m;
      }
    }
    async function w(f) {
      try {
        await ce(g(), { filename: "flowchart", ...f });
      } catch (m) {
        throw e("error", m), m;
      }
    }
    return s({ getSvg: g, exportImage: $, download: w }), (f, m) => (pt(), $t("div", {
      class: "flowchart-diagram",
      style: Tt(n.editable ? { position: "relative" } : void 0),
      "data-editable": n.editable || void 0
    }, [
      a.value.error ? (pt(), $t("div", yo, se(a.value.error.message), 1)) : (pt(), $t("div", {
        key: 1,
        onClick: d,
        innerHTML: a.value.svg
      }, null, 8, mo)),
      c.value ? ge((pt(), $t("textarea", {
        key: 2,
        ref_key: "input",
        ref: r,
        "onUpdate:modelValue": m[0] || (m[0] = (M) => l.value = M),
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
    n.component("FishboneDiagram", Ie), n.component("FlowchartDiagram", wo);
  }
};
export {
  Ot as FLOWCHART_LIMITS,
  Ie as FishboneDiagram,
  wo as FlowchartDiagram,
  mt as TREE_LIMITS,
  ke as countNodes,
  ko as default,
  Ue as defaultFlowchartOptions,
  Bt as defaultFlowchartPreset,
  ce as downloadSvgImage,
  Zt as exportSvgImage,
  Kt as fishboneAppearanceOptions,
  Rt as fishboneThemes,
  Oe as flowchartThemes,
  Se as layoutFishbone,
  he as layoutFlowchart,
  Le as renderFishboneSvg,
  go as renderFlowchartSvg,
  Ve as resolveFlowchartOptions,
  _e as resolveFlowchartTheme,
  we as resolveTheme,
  Ke as validateFlowchart,
  be as validateTree
};
