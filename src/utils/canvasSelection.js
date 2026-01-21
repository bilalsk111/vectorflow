import { svg } from "../canvas/svgCanvas"

const SVGNS = "http://www.w3.org/2000/svg"

export function showCanvasSelection(element) {
  hideCanvasSelection()

  const box = element.getBBox()

  const group = document.createElementNS(SVGNS, "g")
  group.setAttribute("id", "canvas-selection")
  group.__target = element

  const rect = document.createElementNS(SVGNS, "rect")
  rect.setAttribute("x", box.x)
  rect.setAttribute("y", box.y)
  rect.setAttribute("width", box.width)
  rect.setAttribute("height", box.height)
  rect.setAttribute("fill", "none")
  rect.setAttribute("stroke", "#4f46e5")
  rect.setAttribute("stroke-dasharray", "4")

  const rotate = document.createElementNS(SVGNS, "circle")
  rotate.setAttribute("r", 6)
  rotate.setAttribute("fill", "#4f46e5")
  rotate.setAttribute("data-rotate", "true")
  rotate.style.cursor = "grab"
  rotate.setAttribute("cx", box.x + box.width / 2)
  rotate.setAttribute("cy", box.y - 20)

  group.appendChild(rect)
  group.appendChild(rotate)

  createHandles(group, box)
  svg.appendChild(group)
}

function createHandles(group, box) {
  const size = 8

  const handles = {
    tl: [box.x, box.y],
    tr: [box.x + box.width, box.y],
    bl: [box.x, box.y + box.height],
    br: [box.x + box.width, box.y + box.height]
  }

  Object.entries(handles).forEach(([pos, [x, y]]) => {
    const h = document.createElementNS(SVGNS, "rect")
    h.setAttribute("x", x - size / 2)
    h.setAttribute("y", y - size / 2)
    h.setAttribute("width", size)
    h.setAttribute("height", size)
    h.setAttribute("fill", "#4f46e5")
    h.dataset.pos = pos
    h.style.cursor = `${pos}-resize`
    h.style.pointerEvents = "all"
    group.appendChild(h)
  })
}

export function hideCanvasSelection() {
  document.getElementById("canvas-selection")?.remove()
}
