/**
 * A small, data-driven architecture diagram for projects whose repositories
 * don't ship one. Nodes are placed by hand in a fixed viewBox; edges pick the
 * facing sides of the two boxes and draw a soft curve with an arrowhead.
 */

export type DiagramNode = {
  id: string
  x: number
  y: number
  title: string
  sub?: string
  /** `accent` marks the component the project is about. */
  tone?: "default" | "accent"
}

export type DiagramEdge = { from: string; to: string; label?: string; dashed?: boolean }

export type DiagramSpec = { width: number; height: number; nodes: DiagramNode[]; edges: DiagramEdge[] }

const BOX_W = 170
const BOX_H = 62

type Point = { x: number; y: number }

function anchors(a: DiagramNode, b: DiagramNode): { p1: Point; p2: Point; horizontal: boolean } {
  const ac = { x: a.x + BOX_W / 2, y: a.y + BOX_H / 2 }
  const bc = { x: b.x + BOX_W / 2, y: b.y + BOX_H / 2 }
  const dx = bc.x - ac.x
  const dy = bc.y - ac.y
  // Mostly beside each other: connect left/right edges. Otherwise top/bottom.
  if (Math.abs(dx) > BOX_W * 0.75) {
    const dir = Math.sign(dx)
    return {
      p1: { x: ac.x + (dir * BOX_W) / 2, y: ac.y },
      p2: { x: bc.x - (dir * BOX_W) / 2, y: bc.y },
      horizontal: true,
    }
  }
  const dir = Math.sign(dy) || 1
  return {
    p1: { x: ac.x, y: ac.y + (dir * BOX_H) / 2 },
    p2: { x: bc.x, y: bc.y - (dir * BOX_H) / 2 },
    horizontal: false,
  }
}

function curve(p1: Point, p2: Point, horizontal: boolean): string {
  if (horizontal) {
    const mx = (p1.x + p2.x) / 2
    return `M${p1.x} ${p1.y} C${mx} ${p1.y} ${mx} ${p2.y} ${p2.x} ${p2.y}`
  }
  const my = (p1.y + p2.y) / 2
  return `M${p1.x} ${p1.y} C${p1.x} ${my} ${p2.x} ${my} ${p2.x} ${p2.y}`
}

export function ArchitectureDiagram({ spec, title }: { spec: DiagramSpec; title: string }) {
  const byId = new Map(spec.nodes.map((n) => [n.id, n]))
  const markerId = "arrow-" + title.replace(/[^a-z0-9]/gi, "").toLowerCase()

  return (
    <svg
      viewBox={`0 0 ${spec.width} ${spec.height}`}
      className="h-auto w-full"
      role="img"
      aria-label={title}
      style={{ fontFamily: "var(--font-sans), ui-sans-serif, system-ui, sans-serif" }}
    >
      <defs>
        <marker id={markerId} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#8b8b93" />
        </marker>
        <filter id={markerId + "-shadow"} x="-20%" y="-20%" width="140%" height="160%">
          <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#10121a" floodOpacity="0.12" />
        </filter>
      </defs>

      {spec.edges.map((e) => {
        const a = byId.get(e.from)
        const b = byId.get(e.to)
        if (!a || !b) return null
        const { p1, p2, horizontal } = anchors(a, b)
        const d = curve(p1, p2, horizontal)
        const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 }
        const labelW = e.label ? e.label.length * 6.4 + 18 : 0
        return (
          <g key={e.from + e.to}>
            <path
              d={d}
              fill="none"
              stroke="#8b8b93"
              strokeWidth={1.5}
              strokeDasharray={e.dashed ? "5 5" : undefined}
              markerEnd={`url(#${markerId})`}
            />
            {e.label ? (
              <g transform={`translate(${mid.x - labelW / 2} ${mid.y - 11})`}>
                <rect width={labelW} height={22} rx={11} fill="#f6f6f7" stroke="#e2e2e6" />
                <text
                  x={labelW / 2}
                  y={15}
                  textAnchor="middle"
                  fontSize={11}
                  fill="#55555d"
                  style={{ fontFamily: "var(--font-mono), ui-monospace, monospace" }}
                >
                  {e.label}
                </text>
              </g>
            ) : null}
          </g>
        )
      })}

      {spec.nodes.map((n) => {
        const accent = n.tone === "accent"
        return (
          <g key={n.id} transform={`translate(${n.x} ${n.y})`} filter={`url(#${markerId}-shadow)`}>
            <rect width={BOX_W} height={BOX_H} rx={14} fill={accent ? "#141416" : "#ffffff"} stroke={accent ? "#141416" : "#e2e2e6"} />
            <text x={16} y={n.sub ? 27 : 36} fontSize={14} fontWeight={600} fill={accent ? "#fafafa" : "#141416"}>
              {n.title}
            </text>
            {n.sub ? (
              <text
                x={16}
                y={45}
                fontSize={11}
                fill={accent ? "rgba(250,250,250,.7)" : "#6b6b73"}
                style={{ fontFamily: "var(--font-mono), ui-monospace, monospace" }}
              >
                {n.sub}
              </text>
            ) : null}
          </g>
        )
      })}
    </svg>
  )
}
