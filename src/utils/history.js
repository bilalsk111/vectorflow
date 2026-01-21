const undoStack = []
const redoStack = []

export function saveState(svg) {
  undoStack.push(svg.innerHTML)
  redoStack.length = 0
}

export function undo(svg) {
  if (!undoStack.length) return
  redoStack.push(svg.innerHTML)
  svg.innerHTML = undoStack.pop()
}

export function redo(svg) {
  if (!redoStack.length) return
  undoStack.push(svg.innerHTML)
  svg.innerHTML = redoStack.pop()
}
