import { svg } from "../canvas/svgCanvas"
import { editorState } from "../state/editorState"

const SVGNS = "http://www.w3.org/2000/svg"

let handlesGroup = null

export function showResizeHandles(el) {
  removeResizeHandles()

  const bbox = el.getBBox()

  handlesGroup = document.createElementNS(SVGNS, "g")
  handlesGroup.setAttribute("id", "resize-handles")

  const size = 8

  const points = [
    ["tl", bbox.x, bbox.y],
    ["tr", bbox.x + bbox.width, bbox.y],
    ["bl", bbox.x, bbox.y + bbox.height],
    ["br", bbox.x + bbox.width, bbox.y + bbox.height]
  ]

  points.forEach(([pos, x, y]) => {
    const c = document.createElementNS(SVGNS, "circle")
    c.setAttribute("cx", x)
    c.setAttribute("cy", y)
    c.setAttribute("r", size / 2)
    c.setAttribute("data-pos", pos)
    c.setAttribute("fill", "#3b82f6")
    c.style.cursor = `${pos}-resize`
    c.style.pointerEvents = "all"

    handlesGroup.appendChild(c)
  })

  svg.appendChild(handlesGroup)
}

export function removeResizeHandles() {
  if (handlesGroup) {
    handlesGroup.remove()
    handlesGroup = null
  }
}
