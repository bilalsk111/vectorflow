import "./style.css"
import { undo, redo } from "./utils/history"
import { initCanvas,svg } from "../src/canvas/svgCanvas"
import { editorState } from "./state/editorState"
import { setPendingImage } from "./tools/imageTool"


initCanvas()

window.addEventListener("keydown", e => {
  if (e.ctrlKey && e.key === "z") undo(svg)
  if (e.ctrlKey && e.key === "y") redo(svg)
})
const fileInput = document.createElement("input")
fileInput.type = "file"
fileInput.accept = "image/*"
fileInput.style.display = "none"
document.body.appendChild(fileInput)

fileInput.addEventListener("change", () => {
  const file = fileInput.files[0]
  if (!file) return

  const url = URL.createObjectURL(file)
  setPendingImage(url)

  editorState.currentTool = "image"
  fileInput.value = ""
})

document.querySelectorAll(".toolbar-btn").forEach(btn => {
  btn.onclick = () => {
    const tool = btn.dataset.tool

    if (tool === "image") {
      fileInput.click()   // ⚡ INSTANT
      return
    }

    editorState.currentTool = tool
  }
})
