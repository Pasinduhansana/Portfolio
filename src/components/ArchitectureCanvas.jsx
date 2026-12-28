import { useCallback, useEffect, useMemo, useRef, useState } from "react";

const ICONS = {
  cloud: (
    <>
      <path d="M7 18a4.5 4.5 0 0 1-.5-8.97A6 6 0 0 1 18 9.5a4.25 4.25 0 0 1 0 8.5H7z" />
    </>
  ),
  chip: (
    <>
      <rect x="7" y="7" width="10" height="10" rx="1.5" />
      <path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4" />
    </>
  ),
  server: (
    <>
      <rect x="4" y="4" width="16" height="6" rx="1.5" />
      <rect x="4" y="14" width="16" height="6" rx="1.5" />
      <circle cx="8" cy="7" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="8" cy="17" r="0.9" fill="currentColor" stroke="none" />
    </>
  ),
  brain: (
    <>
      <path d="M12 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5.2A3 3 0 0 0 9 18a3 3 0 0 0 3 2 3 3 0 0 0 3-2 3 3 0 0 0 2-5.8A3 3 0 0 0 15 7a3 3 0 0 0-3-3z" />
      <path d="M12 4v16M9 9h6M9 15h6" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="6" rx="7" ry="3" />
      <path d="M5 6v12c0 1.66 3.13 3 7 3s7-1.34 7-3V6" />
      <path d="M5 12c0 1.66 3.13 3 7 3s7-1.34 7-3" />
    </>
  ),
  monitor: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4" />
    </>
  ),
  hub: (
    <>
      <circle cx="12" cy="12" r="3" />
      <circle cx="5" cy="6" r="2" />
      <circle cx="19" cy="6" r="2" />
      <circle cx="5" cy="18" r="2" />
      <circle cx="19" cy="18" r="2" />
      <path d="M7 7.5l3 3M17 7.5l-3 3M7 16.5l3-3M17 16.5l-3-3" />
    </>
  ),
  route: (
    <>
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="18" cy="18" r="2.5" />
      <path d="M8.5 6H14a4 4 0 0 1 0 8H9a4 4 0 0 0 0 8h6.5" />
    </>
  ),
  file: (
    <>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5" />
    </>
  ),
  folder: (
    <>
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </>
  ),
  gear: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </>
  ),
  filter: (
    <>
      <path d="M4 5h16l-6 7v5l-4 2v-7z" />
    </>
  ),
  chart: (
    <>
      <path d="M4 19V9M10 19V5M16 19v-7M22 19H2" />
    </>
  ),
  table: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 10h18M9 10v10" />
    </>
  ),
  download: (
    <>
      <path d="M12 4v10M8 10l4 4 4-4" />
      <path d="M4 18h16" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6" />
      <path d="M16 16l4 4" />
    </>
  ),
  spark: (
    <>
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
    </>
  ),
};

const GRID = 6;
const NODE_PAD = 14;
const STUB = 24;
const TURN_COST = 14;
const OCC_COST = 30;
const DIRS = [
  [1, 0],
  [0, 1],
  [-1, 0],
  [0, -1],
];

function sidePoint(node, side, offset = 0) {
  const hw = node.w / 2;
  const hh = node.h / 2;
  switch (side) {
    case "top":
      return [node.x + offset, node.y - hh];
    case "bottom":
      return [node.x + offset, node.y + hh];
    case "left":
      return [node.x - hw, node.y + offset];
    case "right":
      return [node.x + hw, node.y + offset];
    default:
      return [node.x, node.y];
  }
}

function sideNormal(side) {
  if (side === "left") return [-1, 0];
  if (side === "right") return [1, 0];
  if (side === "top") return [0, -1];
  return [0, 1];
}

function autoSides(from, to) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  if (Math.abs(dx) >= Math.abs(dy)) {
    return dx >= 0 ? ["right", "left"] : ["left", "right"];
  }
  return dy >= 0 ? ["bottom", "top"] : ["top", "bottom"];
}

class MinHeap {
  constructor() {
    this.a = [];
  }
  push(item) {
    this.a.push(item);
    let i = this.a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.a[p].f <= this.a[i].f) break;
      const t = this.a[p];
      this.a[p] = this.a[i];
      this.a[i] = t;
      i = p;
    }
  }
  pop() {
    const top = this.a[0];
    const last = this.a.pop();
    if (this.a.length) {
      this.a[0] = last;
      let i = 0;
      for (;;) {
        const l = i * 2 + 1;
        const r = i * 2 + 2;
        let s = i;
        if (l < this.a.length && this.a[l].f < this.a[s].f) s = l;
        if (r < this.a.length && this.a[r].f < this.a[s].f) s = r;
        if (s === i) break;
        const t = this.a[s];
        this.a[s] = this.a[i];
        this.a[i] = t;
        i = s;
      }
    }
    return top;
  }
  get size() {
    return this.a.length;
  }
}

function nearestFreeCell(si, sj, isBlocked, cols, rows) {
  if (si >= 1 && sj >= 1 && si < cols - 1 && sj < rows - 1 && !isBlocked(si, sj)) return [si, sj];
  const seen = new Set([`${si},${sj}`]);
  const q = [[si, sj, 0]];
  while (q.length) {
    const [i, j, d] = q.shift();
    if (d > 0 && !isBlocked(i, j)) return [i, j];
    if (d >= 40) continue;
    for (const [di, dj] of DIRS) {
      const ni = i + di;
      const nj = j + dj;
      const key = `${ni},${nj}`;
      if (seen.has(key)) continue;
      if (ni < 1 || nj < 1 || ni >= cols - 1 || nj >= rows - 1) continue;
      seen.add(key);
      q.push([ni, nj, d + 1]);
    }
  }
  return [si, sj];
}

function cellAlongNormal(p, n, isBlocked, cols, rows) {
  let i = Math.round(p[0] / GRID);
  let j = Math.round(p[1] / GRID);
  const minOut = Math.max(1, Math.ceil(STUB / GRID));
  for (let s = 0; s < minOut; s++) {
    i += n[0];
    j += n[1];
  }
  if (i < 1) i = 1;
  if (j < 1) j = 1;
  if (i >= cols - 1) i = cols - 2;
  if (j >= rows - 1) j = rows - 2;
  return nearestFreeCell(i, j, isBlocked, cols, rows);
}

function astar(cols, rows, isBlocked, isOcc, start, goal) {
  const [si, sj] = start;
  const [gi, gj] = goal;
  if (si === gi && sj === gj) return [start];

  const open = new MinHeap();
  const best = new Map();
  const parent = new Map();
  const h = (i, j) => Math.abs(i - gi) + Math.abs(j - gj);

  const startKey = `${si},${sj},-1`;
  best.set(startKey, 0);
  open.push({ i: si, j: sj, d: -1, g: 0, f: h(si, sj), key: startKey });

  const closed = new Set();
  let foundKey = null;

  while (open.size) {
    const cur = open.pop();
    if (closed.has(cur.key)) continue;
    closed.add(cur.key);

    if (cur.i === gi && cur.j === gj) {
      foundKey = cur.key;
      break;
    }

    for (let d = 0; d < 4; d++) {
      const ni = cur.i + DIRS[d][0];
      const nj = cur.j + DIRS[d][1];
      if (ni < 0 || nj < 0 || ni >= cols || nj >= rows) continue;
      if (isBlocked(ni, nj)) continue;

      let step = 1;
      if (cur.d !== -1 && cur.d !== d) step += TURN_COST;
      if (isOcc(ni, nj)) step += OCC_COST;
      const g = cur.g + step;
      const nkey = `${ni},${nj},${d}`;
      if (best.has(nkey) && best.get(nkey) <= g) continue;
      best.set(nkey, g);
      parent.set(nkey, cur.key);
      open.push({ i: ni, j: nj, d, g, f: g + h(ni, nj), key: nkey });
    }
  }

  if (!foundKey) return null;

  const cells = [];
  let k = foundKey;
  while (k) {
    const parts = k.split(",");
    cells.push([+parts[0], +parts[1]]);
    k = parent.get(k);
  }
  cells.reverse();
  return cells;
}

function simplifyPoints(pts) {
  const out = [];
  for (const p of pts) {
    const q = [Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10];
    if (!out.length || out[out.length - 1][0] !== q[0] || out[out.length - 1][1] !== q[1]) {
      out.push(q);
    }
  }
  const merged = [];
  for (const p of out) {
    while (merged.length >= 2) {
      const a = merged[merged.length - 2];
      const b = merged[merged.length - 1];
      const cross = (b[0] - a[0]) * (p[1] - b[1]) - (b[1] - a[1]) * (p[0] - b[0]);
      const dot = (p[0] - b[0]) * (b[0] - a[0]) + (p[1] - b[1]) * (b[1] - a[1]);
      if (Math.abs(cross) < 0.01 && dot >= 0) merged.pop();
      else break;
    }
    merged.push(p);
  }
  return absorbMicroJogs(merged, 3);
}

function collinearBetween(a, b, c) {
  const cross = (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]);
  if (Math.abs(cross) > 0.05) return false;
  const dot = (b[0] - a[0]) * (c[0] - b[0]) + (b[1] - a[1]) * (c[1] - b[1]);
  return dot >= -0.01;
}

function absorbMicroJogs(pts, eps) {
  let out = pts.slice();
  let changed = true;
  let guard = 0;
  while (changed && guard++ < 50) {
    changed = false;
    for (let i = 1; i < out.length; i++) {
      const a = out[i - 1];
      const b = out[i];
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (len >= eps) continue;

      if (i === out.length - 1) {
        if (i >= 2) {
          const prev = out[i - 2];
          if (Math.abs(prev[0] - b[0]) < 0.05 || Math.abs(prev[1] - b[1]) < 0.05) {
            out.splice(i - 1, 1);
            changed = true;
            break;
          }
        }
        continue;
      }

      const c = out[i + 1];
      if (collinearBetween(a, b, c)) {
        out.splice(i, 1);
        changed = true;
        break;
      }
      if (i >= 2) {
        const prev = out[i - 2];
        if (collinearBetween(prev, a, b)) {
          out.splice(i - 1, 1);
          changed = true;
          break;
        }
      }

      const horizJog =
        Math.abs(a[1] - b[1]) < 0.05 &&
        Math.abs(b[0] - c[0]) < 0.05 &&
        Math.abs(a[0] - b[0]) > 0.05 &&
        Math.abs(b[1] - c[1]) > 0.05;
      if (horizJog) {
        out.splice(i - 1, 3, a, [a[0], c[1]], c);
        changed = true;
        break;
      }

      const vertJog =
        Math.abs(a[0] - b[0]) < 0.05 &&
        Math.abs(b[1] - c[1]) < 0.05 &&
        Math.abs(a[1] - b[1]) > 0.05 &&
        Math.abs(c[0] - a[0]) > 0.05;
      if (vertJog) {
        out.splice(i - 1, 3, a, [c[0], a[1]], c);
        changed = true;
        break;
      }
    }
  }
  const dedup = [];
  for (const p of out) {
    if (!dedup.length || dedup[dedup.length - 1][0] !== p[0] || dedup[dedup.length - 1][1] !== p[1]) {
      dedup.push(p);
    }
  }
  return dedup;
}

function toPath(pts) {
  if (!pts.length) return "";
  return pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p[0]} ${p[1]}`).join(" ");
}

function manhattanEntry(a, b, fromNormal) {
  if (Math.abs(a[0] - b[0]) < 0.05 || Math.abs(a[1] - b[1]) < 0.05) return [b];
  const firstHorizontal = fromNormal[0] !== 0;
  const bend = firstHorizontal ? [b[0], a[1]] : [a[0], b[1]];
  return [bend, b];
}

function manhattanExit(a, b, toNormal) {
  if (Math.abs(a[0] - b[0]) < 0.05 || Math.abs(a[1] - b[1]) < 0.05) return [b];
  const lastHorizontal = toNormal[0] !== 0;
  const bend = lastHorizontal ? [a[0], b[1]] : [b[0], a[1]];
  return [bend, b];
}

function renderCellPath(cells, p0, n0, p1, n1) {
  if (cells.length === 1) {
    const c = [cells[0][0] * GRID, cells[0][1] * GRID];
    if (Math.abs(p0[0] - p1[0]) < 0.05 || Math.abs(p0[1] - p1[1]) < 0.05) {
      return simplifyPoints([p0, c, p1]);
    }
    return simplifyPoints([p0, ...manhattanEntry(p0, c, n0), ...manhattanExit(c, p1, n1)]);
  }

  const pts = cells.map(([i, j]) => [i * GRID, j * GRID]);
  const head = manhattanEntry(p0, pts[0], n0);
  const tail = manhattanExit(pts[pts.length - 1], p1, n1);

  return simplifyPoints([p0, ...head, ...pts, ...tail, p1]);
}

function routeAllEdges(edgeDefs, nodes, width, height) {
  const cols = Math.ceil(width / GRID) + 2;
  const rows = Math.ceil(height / GRID) + 2;

  const blocked = new Uint8Array(cols * rows);
  for (const n of nodes) {
    const x0 = n.x - n.w / 2 - NODE_PAD;
    const x1 = n.x + n.w / 2 + NODE_PAD;
    const y0 = n.y - n.h / 2 - NODE_PAD;
    const y1 = n.y + n.h / 2 + NODE_PAD;
    const i0 = Math.max(0, Math.floor(x0 / GRID));
    const i1 = Math.min(cols - 1, Math.floor(x1 / GRID));
    const j0 = Math.max(0, Math.floor(y0 / GRID));
    const j1 = Math.min(rows - 1, Math.floor(y1 / GRID));
    for (let j = j0; j <= j1; j++) {
      for (let i = i0; i <= i1; i++) blocked[j * cols + i] = 1;
    }
  }
  const isBlocked = (i, j) => i < 0 || j < 0 || i >= cols || j >= rows || blocked[j * cols + i] === 1;

  const occ = new Uint8Array(cols * rows);
  const isOcc = (i, j) => occ[j * cols + i] === 1;

  const nodeMap = {};
  for (const n of nodes) nodeMap[n.id] = n;

  return edgeDefs.map((edge) => {
    const from = nodeMap[edge.from];
    const to = nodeMap[edge.to];
    if (!from || !to) return { ...edge, path: "" };

    const [fromSide, toSide] =
      edge.fromSide && edge.toSide ? [edge.fromSide, edge.toSide] : autoSides(from, to);

    const p0 = sidePoint(from, fromSide, edge.fromOffset || 0);
    const p1 = sidePoint(to, toSide, edge.toOffset || 0);
    const n0 = sideNormal(fromSide);
    const n1 = sideNormal(toSide);

    const start = cellAlongNormal(p0, n0, isBlocked, cols, rows);
    const goal = cellAlongNormal(p1, n1, isBlocked, cols, rows);

    const cells = astar(cols, rows, isBlocked, isOcc, start, goal);

    if (!cells) {
      const sc = [start[0] * GRID, start[1] * GRID];
      const ec = [goal[0] * GRID, goal[1] * GRID];
      const midX = (sc[0] + ec[0]) / 2;
      const midY = (sc[1] + ec[1]) / 2;
      const horizontal = n0[0] !== 0;
      const raw = horizontal
        ? [p0, [sc[0], p0[1]], sc, [midX, sc[1]], [midX, ec[1]], ec, [ec[0], p1[1]], p1]
        : [p0, [p0[0], sc[1]], sc, [sc[0], midY], [ec[0], midY], ec, [p1[0], ec[1]], p1];
      return { ...edge, path: toPath(simplifyPoints(raw)) };
    }

    const path = toPath(renderCellPath(cells, p0, n0, p1, n1));

    for (const [i, j] of cells) {
      if (i >= 0 && j >= 0 && i < cols && j < rows) occ[j * cols + i] = 1;
    }

    return { ...edge, path };
  });
}

export default function ArchitectureCanvas({ data, accent = "#f97316" }) {
  const wrapRef = useRef(null);
  const svgRef = useRef(null);
  const [view, setView] = useState({ x: 0, y: 0, w: data.width, h: data.height });
  const [selected, setSelected] = useState(null);
  const [hovered, setHovered] = useState(null);
  const [dragging, setDragging] = useState(false);
  const dragRef = useRef({ startX: 0, startY: 0, origX: 0, origY: 0, moved: false });
  const pinchRef = useRef(null);
  const nodeDragRef = useRef(null);
  const suppressClickRef = useRef(false);

  const [positions, setPositions] = useState(() => {
    const m = new Map();
    data.nodes.forEach((n) => m.set(n.id, { x: n.x, y: n.y }));
    return m;
  });

  useEffect(() => {
    const m = new Map();
    data.nodes.forEach((n) => m.set(n.id, { x: n.x, y: n.y }));
    setPositions(m);
  }, [data.nodes]);

  const nodes = useMemo(
    () => data.nodes.map((n) => {
      const p = positions.get(n.id);
      return p ? { ...n, x: p.x, y: p.y } : n;
    }),
    [data.nodes, positions]
  );

  const nodeMap = useMemo(() => {
    const m = {};
    nodes.forEach((n) => (m[n.id] = n));
    return m;
  }, [nodes]);

  const fitView = useCallback(() => {
    setView({ x: 0, y: 0, w: data.width, h: data.height });
  }, [data.width, data.height]);

  const zoomAt = useCallback(
    (factor, cx, cy) => {
      setView((v) => {
        const nw = Math.min(data.width * 2.5, Math.max(data.width * 0.35, v.w * factor));
        const nh = nw * (data.height / data.width);
        const rx = (cx - v.x) / v.w;
        const ry = (cy - v.y) / v.h;
        return { x: cx - rx * nw, y: cy - ry * nh, w: nw, h: nh };
      });
    },
    [data.width, data.height]
  );

  const toSvgPoint = useCallback(
    (clientX, clientY) => {
      const svg = svgRef.current;
      if (!svg) return [data.width / 2, data.height / 2];
      const rect = svg.getBoundingClientRect();
      const px = (clientX - rect.left) / rect.width;
      const py = (clientY - rect.top) / rect.height;
      return [view.x + px * view.w, view.y + py * view.h];
    },
    [view, data.width, data.height]
  );

  const onWheel = useCallback(
    (e) => {
      e.preventDefault();
      const [cx, cy] = toSvgPoint(e.clientX, e.clientY);
      zoomAt(e.deltaY > 0 ? 1.12 : 0.89, cx, cy);
    },
    [toSvgPoint, zoomAt]
  );

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const handler = (e) => onWheel(e);
    el.addEventListener("wheel", handler, { passive: false });
    return () => el.removeEventListener("wheel", handler);
  }, [onWheel]);

  const onPointerDown = useCallback(
    (e) => {
      if (e.target.closest("[data-node]")) return;
      setDragging(true);
      dragRef.current = {
        startX: e.clientX,
        startY: e.clientY,
        origX: view.x,
        origY: view.y,
        moved: false,
      };
      e.currentTarget.setPointerCapture?.(e.pointerId);
    },
    [view]
  );

  const onPointerMove = useCallback(
    (e) => {
      if (!dragging) return;
      const svg = svgRef.current;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      const dx = ((e.clientX - dragRef.current.startX) / rect.width) * view.w;
      const dy = ((e.clientY - dragRef.current.startY) / rect.height) * view.h;
      if (Math.abs(e.clientX - dragRef.current.startX) > 3 || Math.abs(e.clientY - dragRef.current.startY) > 3) {
        dragRef.current.moved = true;
      }
      setView((v) => ({ ...v, x: dragRef.current.origX - dx, y: dragRef.current.origY - dy }));
    },
    [dragging, view.w, view.h]
  );

  const onPointerUp = useCallback(() => {
    setDragging(false);
  }, []);

  const onTouchStart = useCallback((e) => {
    if (e.touches.length === 2) {
      const [t1, t2] = e.touches;
      pinchRef.current = {
        dist: Math.hypot(t1.clientX - t2.clientX, t1.clientY - t2.clientY),
        cx: (t1.clientX + t2.clientX) / 2,
        cy: (t1.clientY + t2.clientY) / 2,
      };
    }
  }, []);

  const onTouchMove = useCallback(
    (e) => {
      if (e.touches.length === 2 && pinchRef.current) {
        e.preventDefault();
        const [t1, t2] = e.touches;
        const dist = Math.hypot(t1.clientX - t2.clientX, t1.clientY - t2.clientY);
        const factor = pinchRef.current.dist / dist;
        const [cx, cy] = toSvgPoint(pinchRef.current.cx, pinchRef.current.cy);
        zoomAt(factor, cx, cy);
        pinchRef.current.dist = dist;
      }
    },
    [toSvgPoint, zoomAt]
  );

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ts = (e) => onTouchStart(e);
    const tm = (e) => onTouchMove(e);
    const te = () => (pinchRef.current = null);
    el.addEventListener("touchstart", ts, { passive: true });
    el.addEventListener("touchmove", tm, { passive: false });
    el.addEventListener("touchend", te);
    return () => {
      el.removeEventListener("touchstart", ts);
      el.removeEventListener("touchmove", tm);
      el.removeEventListener("touchend", te);
    };
  }, [onTouchStart, onTouchMove]);

  const onNodePointerDown = useCallback(
    (e, node) => {
      e.stopPropagation();
      e.currentTarget.setPointerCapture?.(e.pointerId);
      const [ox, oy] = toSvgPoint(e.clientX, e.clientY);
      nodeDragRef.current = {
        id: node.id,
        clientX: e.clientX,
        clientY: e.clientY,
        grabDX: ox - node.x,
        grabDY: oy - node.y,
        moved: false,
      };
    },
    [toSvgPoint]
  );

  const onNodePointerMove = useCallback(
    (e, node) => {
      const d = nodeDragRef.current;
      if (!d || d.id !== node.id) return;
      if (!d.moved) {
        const dist = Math.hypot(e.clientX - d.clientX, e.clientY - d.clientY);
        if (dist < 4) return;
        d.moved = true;
      }
      const [px, py] = toSvgPoint(e.clientX, e.clientY);
      const hw = node.w / 2;
      const hh = node.h / 2;
      const x = Math.min(data.width - hw, Math.max(hw, px - d.grabDX));
      const y = Math.min(data.height - hh, Math.max(hh, py - d.grabDY));
      setPositions((prev) => {
        const next = new Map(prev);
        next.set(node.id, { x, y });
        return next;
      });
    },
    [toSvgPoint, data.width, data.height]
  );

  const onNodePointerUp = useCallback((e, node) => {
    const d = nodeDragRef.current;
    if (d && d.id === node.id && d.moved) {
      suppressClickRef.current = true;
    }
    nodeDragRef.current = null;
  }, []);

  const selNode = selected ? nodeMap[selected] : null;

  const groupColor = (g) => g?.color || accent;
  const nodeColor = (n) => n?.color || groupColor(data.groups.find((g) => g.id === n?.group));

  const edges = useMemo(() => {
    const routed = routeAllEdges(data.edges, nodes, data.width, data.height);
    return routed.map((e, i) => ({
      ...e,
      isHot: Boolean(selected) && (e.from === selected || e.to === selected),
      key: i,
    }));
  }, [data.edges, nodes, data.width, data.height, selected]);

  return (
    <div className="arch-root">
      <div className="arch-toolbar">
        <div className="arch-legend">
          {data.groups.map((g) => (
            <span key={g.id} className="arch-legend-item">
              <span className="arch-legend-dot" style={{ background: groupColor(g) }} />
              {g.label.split(" — ")[0]}
            </span>
          ))}
        </div>
        <div className="arch-zoom">
          <button type="button" aria-label="Zoom out" onClick={() => zoomAt(1.2, view.x + view.w / 2, view.y + view.h / 2)}>−</button>
          <button type="button" aria-label="Reset view" onClick={fitView}>⟲</button>
          <button type="button" aria-label="Zoom in" onClick={() => zoomAt(0.82, view.x + view.w / 2, view.y + view.h / 2)}>+</button>
        </div>
      </div>

      <div
        ref={wrapRef}
        className={`arch-viewport${dragging ? " is-dragging" : ""}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
      >
        <svg
          ref={svgRef}
          viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`}
          preserveAspectRatio="xMidYMid meet"
          className="arch-svg"
          role="img"
          aria-label="System architecture diagram"
        >
          <defs>
            <filter id="arch-node-shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#000" floodOpacity="0.35" />
            </filter>
          </defs>

          {data.groups.map((g) => {
            const c = groupColor(g);
            return (
              <g key={g.id} className="arch-group">
                <rect
                  x={g.x}
                  y={g.y}
                  width={g.w}
                  height={g.h}
                  rx={14}
                  className="arch-group-rect"
                  style={{ stroke: c, strokeOpacity: 0.45, fill: c, fillOpacity: 0.04 }}
                />
                <text x={g.x + 16} y={g.y + 26} className="arch-group-label" style={{ fill: c, opacity: 0.85 }}>
                  {g.label}
                </text>
              </g>
            );
          })}

          <g className="arch-edges">
            {edges.map((e) => (
              <g key={e.key} className={`arch-edge${e.isHot ? " is-hot" : ""}`}>
                <path d={e.path} className="arch-edge-hit" />
                <path
                  d={e.path}
                  className="arch-edge-line"
                  style={e.isHot ? { color: accent } : undefined}
                />
              </g>
            ))}
          </g>

          <g className="arch-nodes">
            {nodes.map((n) => {
              const isSel = selected === n.id;
              const isHot = hovered === n.id || isSel;
              const c = nodeColor(n);
              const x = n.x - n.w / 2;
              const y = n.y - n.h / 2;
              return (
                <g
                  key={n.id}
                  data-node
                  className={`arch-node${isSel ? " is-selected" : ""}${isHot ? " is-hot" : ""}`}
                  transform={`translate(${x} ${y})`}
                  tabIndex={0}
                  role="button"
                  aria-label={`${n.label} — ${n.sub}. Drag to reposition.`}
                  aria-pressed={isSel}
                  onPointerDown={(ev) => onNodePointerDown(ev, n)}
                  onPointerMove={(ev) => onNodePointerMove(ev, n)}
                  onPointerUp={(ev) => onNodePointerUp(ev, n)}
                  onClick={(ev) => {
                    ev.stopPropagation();
                    if (suppressClickRef.current) {
                      suppressClickRef.current = false;
                      return;
                    }
                    setSelected(isSel ? null : n.id);
                  }}
                  onKeyDown={(ev) => {
                    if (ev.key === "Enter" || ev.key === " ") {
                      ev.preventDefault();
                      setSelected(isSel ? null : n.id);
                    }
                  }}
                  onPointerEnter={() => setHovered(n.id)}
                  onPointerLeave={() => setHovered(null)}
                >
                  <rect
                    width={n.w}
                    height={n.h}
                    rx={14}
                    className="arch-node-rect"
                    filter={isHot ? "url(#arch-node-shadow)" : undefined}
                    style={isHot ? { stroke: c } : undefined}
                  />
                  <rect
                    width={4}
                    height={n.h}
                    rx={2}
                    x={0}
                    y={0}
                    fill={c}
                    opacity={isHot ? 1 : 0.7}
                    style={{ pointerEvents: "none" }}
                  />
                  <g className="arch-node-icon" transform="translate(14 16)" style={{ color: isHot ? c : undefined }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      {ICONS[n.icon] || ICONS.server}
                    </svg>
                  </g>
                  <text x={46} y={27} className="arch-node-label">
                    {n.label}
                  </text>
                  <text x={46} y={45} className="arch-node-sub">
                    {n.sub}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>

        {selNode && (
          <aside className="arch-panel" aria-live="polite">
            <button type="button" className="arch-panel-close" aria-label="Close detail" onClick={() => setSelected(null)}>
              ×
            </button>
            <span className="arch-panel-layer" style={{ color: selNode ? nodeColor(selNode) : accent }}>
              {selNode.layer}
            </span>
            <h4 className="arch-panel-title">{selNode.label}</h4>
            <p className="arch-panel-sub">{selNode.sub}</p>
            {selNode.desc && <p className="arch-panel-desc">{selNode.desc}</p>}
          </aside>
        )}
      </div>

      <p className="arch-hint">Scroll to zoom · Drag canvas to pan · Drag nodes to reposition · Click a node for details</p>
    </div>
  );
}
