import { svg } from "../canvas/svgCanvas"
import { editorState } from "../state/editorState"

const SVGNS = "http://www.w3.org/2000/svg"

let path = null

const pencilTool = {
  onMouseDown(e) {
    editorState.isDrawing = true

    path = document.createElementNS(SVGNS, "path")
    path.setAttribute("fill", "none")
    path.setAttribute("stroke", editorState.fillColor)
    path.setAttribute("stroke-width", "2")

    path.setAttribute("d", `M ${e.offsetX} ${e.offsetY}`)
    svg.appendChild(path)
  },

  onMouseMove(e) {
    if (!editorState.isDrawing || !path) return

    const d = path.getAttribute("d")
    path.setAttribute("d", `${d} L ${e.offsetX} ${e.offsetY}`)
  },

  onMouseUp() {
    editorState.isDrawing = false
    path = null
  }
}

export default pencilTool
