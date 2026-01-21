import { svg } from "../canvas/svgCanvas"
import { editorState } from "../state/editorState"
import { selectElem } from "./selectTool"
import { enableTextEdit } from "./textEdit"

const SVGNS = "http://www.w3.org/2000/svg"

const textTool = {
  onMouseDown(e) {
    if (e.target !== svg) return

    const text = document.createElementNS(SVGNS, "text")

    text.setAttribute("x", e.offsetX)
    text.setAttribute("y", e.offsetY + 5)
    text.setAttribute("fill", editorState.fillColor)
    text.setAttribute("font-size", "16")
    text.textContent = "Text"

    text.addEventListener("dblclick", () => {
      if (!editorState.editingText) {
        enableTextEdit(text)
      }
    })

    svg.appendChild(text)
    selectElem(text)
  },

  onMouseMove() {},
  onMouseUp() {}
}

export default textTool
