import { editorState } from "../state/editorState"
import { showCanvasSelection } from "../utils/canvasSelection"

export function selectElem(el) {
  if (!el || el === editorState.canvasSelectionRect || el.tagName === "SVG") return

  editorState.selectedElem = el
  showCanvasSelection(el)
}
