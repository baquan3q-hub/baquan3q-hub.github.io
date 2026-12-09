import type { Tool } from '../data/skills'

/** `i` staggers the HELLO logos' pop-in. */
export default function ToolTile({ tool, big = false, i }: { tool: Tool; big?: boolean; i?: number }) {
  const style = i === undefined ? undefined : ({ '--i': i } as React.CSSProperties)
  return (
    <span className={`tile ${big ? 'tile-big' : ''}`} title={tool.name} style={style}>
      <img src={tool.icon} alt={big ? '' : tool.name} width="128" height="128" loading="lazy" decoding="async" />
    </span>
  )
}
