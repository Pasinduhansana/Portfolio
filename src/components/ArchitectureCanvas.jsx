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
};

function getSidePoint(node, side, offset = 0) {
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

function buildPath(edge, nodeMap) {
  const from = nodeMap[edge.from];
  const to = nodeMap[edge.to];
  if (!from || !to) return "";
  const start = getSidePoint(from, edge.fromSide, edge.fromOffset);
  const end = getSidePoint(to, edge.toSide, edge.toOffset);
  const pts = [start, ...(edge.waypoints || []), end];
  return pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p[0]} ${p[1]}`).join(" ");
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

  const nodeMap = useMemo(() => {
    const m = {};
    data.nodes.forEach((n) => (m[n.id] = n));
    return m;
  }, [data.nodes]);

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

  const selNode = selected ? nodeMap[selected] : null;

  const edges = useMemo(
    () =>
      data.edges.map((e, i) => {
        const path = buildPath(e, nodeMap);
        const isHot = selected && (e.from === selected || e.to === selected);
        return { ...e, path, isHot, key: i };
      }),
    [data.edges, nodeMap, selected]
  );

  return (
    <div className="arch-root">
      <div className="arch-toolbar">
        <div className="arch-legend">
          {data.groups.map((g) => (
            <span key={g.id} className="arch-legend-item">
              <span className="arch-legend-dot" style={{ background: accent, opacity: 0.35 + 0.65 * (data.groups.indexOf(g) / Math.max(1, data.groups.length - 1)) }} />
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
            <marker id={`arch-arrow-${accent.replace("#", "")}`} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 1.5 1.5 L 8.5 5 L 1.5 8.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </marker>
            <filter id="arch-node-shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#000" floodOpacity="0.35" />
            </filter>
          </defs>

          {data.groups.map((g) => (
            <g key={g.id} className="arch-group">
              <rect x={g.x} y={g.y} width={g.w} height={g.h} rx={18} className="arch-group-rect" />
              <text x={g.x + 16} y={g.y + 26} className="arch-group-label">
                {g.label}
              </text>
            </g>
          ))}

          <g className="arch-edges">
            {edges.map((e) => (
              <g key={e.key} className={`arch-edge${e.isHot ? " is-hot" : ""}`}>
                <path d={e.path} className="arch-edge-hit" />
                <path
                  d={e.path}
                  className="arch-edge-line"
                  markerEnd={`url(#arch-arrow-${accent.replace("#", "")})`}
                  style={{ color: e.isHot ? accent : undefined }}
                />
              </g>
            ))}
          </g>

          <g className="arch-nodes">
            {data.nodes.map((n) => {
              const isSel = selected === n.id;
              const isHot = hovered === n.id || isSel;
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
                  aria-label={`${n.label} — ${n.sub}`}
                  aria-pressed={isSel}
                  onClick={(ev) => {
                    ev.stopPropagation();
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
                    style={isHot ? { stroke: accent } : undefined}
                  />
                  <g className="arch-node-icon" transform="translate(14 16)" style={{ color: isHot ? accent : undefined }}>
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
            <span className="arch-panel-layer" style={{ color: accent }}>
              {selNode.layer}
            </span>
            <h4 className="arch-panel-title">{selNode.label}</h4>
            <p className="arch-panel-sub">{selNode.sub}</p>
            {selNode.desc && <p className="arch-panel-desc">{selNode.desc}</p>}
          </aside>
        )}
      </div>

      <p className="arch-hint">Scroll to zoom · Drag to pan · Click a node for details</p>
    </div>
  );
}
