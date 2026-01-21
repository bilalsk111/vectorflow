export const editorState = {
  currentTool: "select",

  backgroundColor: "#1e1e1e",
  fillColor: "#ffffff",

  selectedElem: null,

  // draw
  isDrawing: false,
  startX: 0,
  startY: 0,

  // drag
  isDragging: false,
  dragOffsetX: 0,
  dragOffsetY: 0,

  // resize
  isResizing: false,
  resizeHandle: null,
  startBox: null,

  //rotate
  isRotating: false,
  rotateStartAngle: 0,
  rotateCenter: null
}
