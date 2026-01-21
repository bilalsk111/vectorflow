import { svg } from "../canvas/svgCanvas"
import { editorState } from "../state/editorState"

const SVGNS = "http://www.w3.org/2000/svg"
let rect = null

const rectangleTool = {
  onMouseDown(e) {
    if (e.target !== svg) return

    editorState.isDrawing = true
    editorState.startX = e.offsetX
    editorState.startY = e.offsetY

    rect = document.createElementNS(SVGNS, "rect")
    rect.setAttribute("x", editorState.startX)
    rect.setAttribute("y", editorState.startY)
    rect.setAttribute("width", 0)
    rect.setAttribute("height", 0)
    rect.setAttribute("fill", editorState.fillColor)

    svg.appendChild(rect)
  },

  onMouseMove(e) {
    if (!editorState.isDrawing || !rect) return

    const w = e.offsetX - editorState.startX
    const h = e.offsetY - editorState.startY

    rect.setAttribute("width", Math.abs(w))
    rect.setAttribute("height", Math.abs(h))
    rect.setAttribute("x", Math.min(e.offsetX, editorState.startX))
    rect.setAttribute("y", Math.min(e.offsetY, editorState.startY))
  },

  onMouseUp() {
    editorState.isDrawing = false
    rect = null
  }
}

export default rectangleTool
