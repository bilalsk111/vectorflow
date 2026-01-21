import { svg } from "../canvas/svgCanvas"
import { editorState } from "../state/editorState"
import { selectElem } from "./selectTool"

const SVGNS = "http://www.w3.org/2000/svg"

let circle, startX, startY, isDraw = false

const circleTool = {
  onMouseDown(e) {
    isDraw = true
    startX = e.offsetX
    startY = e.offsetY

    circle = document.createElementNS(SVGNS, "circle")
    circle.setAttribute("cx", startX)
    circle.setAttribute("cy", startY)
    circle.setAttribute("r", 0)
    circle.setAttribute("fill", editorState.fillColor)

    svg.appendChild(circle)
  },

  onMouseMove(e) {
    if (!isDraw) return
const dx = e.offsetX - startX;
const dy = e.offsetY - startY;
const r = Math.sqrt(dx * dx + dy * dy);

circle.setAttribute("r", r);
  },

  onMouseUp() {
    isDraw = false
  }
}

export default circleTool
