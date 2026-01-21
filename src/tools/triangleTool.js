import { svg } from "../canvas/svgCanvas"
import { editorState } from "../state/editorState"
import { selectElem } from "./selectTool"

const SVGNS = "http://www.w3.org/2000/svg"

let poly, startX, startY, isDraw = false

const triangleTool = {
  onMouseDown(e) {
    isDraw = true
    startX = e.offsetX
    startY = e.offsetY

    poly = document.createElementNS(SVGNS, "polygon")
    poly.setAttribute("x", startX)
    poly.setAttribute("y", startY)
    poly.setAttribute("fill", editorState.fillColor)

    svg.appendChild(poly)
  },

  onMouseMove(e) {
    if (!isDraw) return

    const points = `
    ${startX},${e.offsetY}
    ${e.offsetX},${e.offsetY}
    ${(startX + e.offsetX)/ 2},${startY}
    `
   poly.setAttribute('points', points)
  },

  onMouseUp() {
    isDraw = false
  }
}

export default triangleTool
