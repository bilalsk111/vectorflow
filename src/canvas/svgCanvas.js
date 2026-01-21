import { editorState } from "../state/editorState"
import { selectElem } from "../tools/selectTool"
import { moveElement } from "../utils/moveElement"
import { showCanvasSelection, hideCanvasSelection } from "../utils/canvasSelection"
import { startResize, resizeElement, stopResize } from "../utils/resizeLogic"

import rectangleTool from "../tools/rectangleTool"
import circleTool from "../tools/circleTool"
import triangleTool from "../tools/triangleTool"
import textTool from "../tools/textTool"
import imageTool from "../tools/imageTool"
import pencilTool from "../tools/pencilTool"

export const svg = document.getElementById("canvas")

const tools = {
  rectangle: rectangleTool,
  circle: circleTool,
  triangle: triangleTool,
  text: textTool,
  image: imageTool,
  pencil: pencilTool
}

export function initCanvas() {
  svg.style.background = editorState.backgroundColor
}

svg.addEventListener("mousedown", (e) => {
  editorState.startX = e.offsetX
  editorState.startY = e.offsetY

  if (e.target.dataset?.pos) {
    startResize(e)
    return
  }

  if (e.target.dataset?.rotate) {
    editorState.isRotating = true
    const box = editorState.selectedElem.getBBox()
    editorState.rotateCenter = {
      x: box.x + box.width / 2,
      y: box.y + box.height / 2
    }
    editorState.rotateStartAngle = Math.atan2(
      e.offsetY - editorState.rotateCenter.y,
      e.offsetX - editorState.rotateCenter.x
    )
    return
  }

  if (editorState.currentTool === "select") {
    if (e.target !== svg && e.target.id !== "canvas-selection") {
      selectElem(e.target)
      editorState.isDragging = true

      const box = e.target.getBBox()
      editorState.dragOffsetX = e.offsetX - box.x
      editorState.dragOffsetY = e.offsetY - box.y
    } else {
      hideCanvasSelection()
      editorState.selectedElem = null
    }
    return
  }

  hideCanvasSelection()
  editorState.selectedElem = null

  const tool = tools[editorState.currentTool]
  if (tool && typeof tool.onMouseDown === "function") {
    tool.onMouseDown(e)
  }
})

svg.addEventListener("mousemove", (e) => {
  if (editorState.isResizing) {
    resizeElement(e)
    return
  }

  if (editorState.isRotating) {
    const angle = Math.atan2(
      e.offsetY - editorState.rotateCenter.y,
      e.offsetX - editorState.rotateCenter.x
    )
    const deg = ((angle - editorState.rotateStartAngle) * 180) / Math.PI
    const c = editorState.rotateCenter
    editorState.selectedElem.setAttribute(
      "transform",
      `rotate(${deg} ${c.x} ${c.y})`
    )
    showCanvasSelection(editorState.selectedElem)
    return
  }

  if (editorState.isDragging && editorState.selectedElem) {
    moveElement(
      editorState.selectedElem,
      e.offsetX - editorState.dragOffsetX,
      e.offsetY - editorState.dragOffsetY
    )
    showCanvasSelection(editorState.selectedElem)
    return
  }

  const tool = tools[editorState.currentTool]
  if (tool && typeof tool.onMouseMove === "function") {
    tool.onMouseMove(e)
  }
})

svg.addEventListener("mouseup", () => {
  editorState.isDragging = false
  editorState.isDrawing = false
  editorState.isRotating = false

  stopResize()

  const tool = tools[editorState.currentTool]
  if (tool && typeof tool.onMouseUp === "function") {
    tool.onMouseUp()
  }
})
