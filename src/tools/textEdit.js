import { svg } from "../canvas/svgCanvas"
import { editorState } from "../state/editorState"

export function enableTextEdit(textEl) {
  editorState.editingText = textEl

  const bbox = textEl.getBBox()

  const input = document.createElement("input")
  input.value = textEl.textContent

  input.style.position = "absolute"
  input.style.left = `${bbox.x + svg.getBoundingClientRect().left}px`
  input.style.top = `${bbox.y + svg.getBoundingClientRect().top}px`
  input.style.width = bbox.width + 20 + "px"
  input.style.fontSize = textEl.getAttribute("font-size") + "px"
  input.style.fontFamily = "Inter, sans-serif"
  input.style.color = textEl.getAttribute("fill")
  input.style.background = "transparent"
  input.style.border = "1px solid #3b82f6"
  input.style.outline = "none"
  input.style.zIndex = "1000"

  document.body.appendChild(input)
  input.focus()

  textEl.style.visibility = "hidden"

  input.onblur = () => finishTextEdit(input)
  input.onkeydown = e => {
    if (e.key === "Enter") finishTextEdit(input)
  }
}

function finishTextEdit(input) {
  const textEl = editorState.editingText
  if (!textEl) return

  textEl.textContent = input.value
  textEl.style.visibility = "visible"

  input.remove()
  editorState.editingText = null
}
