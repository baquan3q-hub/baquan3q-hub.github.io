import type { Tool } from '../data/skills'

export default function ToolTile({ tool, big = false }: { tool: Tool; big?: boolean }) {
  return (
    <span className={`tile ${big ? 'tile-big' : ''}`} title={tool.name}>
      <img src={tool.icon} alt={big ? '' : tool.name} width="128" height="128" loading="lazy" decoding="async" />
    </span>
  )
}
