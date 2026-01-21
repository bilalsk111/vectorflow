import { editorState } from "../state/editorState"
import { showCanvasSelection } from "./canvasSelection"

export function startResize(e) {
    const group = e.target.closest("#canvas-selection")
    if (!group || !group.__target) return

    editorState.isResizing = true
    editorState.resizeHandle = e.target.dataset.pos
    editorState.selectedElem = group.__target

    editorState.startX = e.offsetX
    editorState.startY = e.offsetY
    editorState.startBox = editorState.selectedElem.getBBox()
}


export function resizeElement(e) {
    const el = editorState.selectedElem
    if (!el) return

    const dx = e.offsetX - editorState.startX
    const dy = e.offsetY - editorState.startY
    const box = editorState.startBox

    switch (el.tagName) {
        case "rect":
        case "image":
            resizeRectLike(el, box, dx, dy)
            break

        case "circle":
            resizeCircle(el, box, dx, dy)
            break

        case "polygon":
            resizePolygon(el, box, dx, dy)
            break

        case "path":
            resizePath(el, box, dx, dy)
            break
        case "text":
            resizeText(el, box, dy)
            break

    }

    showCanvasSelection(el)
}

export function stopResize() {
    editorState.isResizing = false
    editorState.resizeHandle = null
    editorState.startBox = null
}
function resizeRectLike(el, box, dx, dy) {
    let x = box.x
    let y = box.y
    let w = box.width
    let h = box.height

    switch (editorState.resizeHandle) {
        case "br":
            w += dx
            h += dy
            break

        case "tr":
            w += dx
            h -= dy
            y += dy
            break

        case "bl":
            w -= dx
            h += dy
            x += dx
            break

        case "tl":
            w -= dx
            h -= dy
            x += dx
            y += dy
            break
    }

    el.setAttribute("x", x)
    el.setAttribute("y", y)
    el.setAttribute("width", Math.max(10, w))
    el.setAttribute("height", Math.max(10, h))
}


function resizeCircle(el, box, dx, dy) {
    const r = Math.max(5, (box.width + dx) / 2)
    el.setAttribute("r", r)
}
function resizePolygon(el, box, dx, dy) {
    const SENSITIVITY = 0.006
    const delta = (dx + dy) / 2

    let scale = 1 + delta * SENSITIVITY
    scale = Math.max(0.2, Math.min(scale, 5))

    const cx = box.x + box.width / 2
    const cy = box.y + box.height / 2

    const points = [...el.points].map(p => {
        const x = cx + (p.x - cx) * scale
        const y = cy + (p.y - cy) * scale
        return `${x},${y}`
    })

    el.setAttribute("points", points.join(" "))
}


function resizePath(el, box, dx, dy) {
    const scaleX = (box.width + dx) / box.width
    const scaleY = (box.height + dy) / box.height

    const cx = box.x + box.width / 2
    const cy = box.y + box.height / 2

    const d = el.getAttribute("d")
    const nums = d.match(/-?\d+(\.\d+)?/g).map(Number)

    let i = 0
    const newD = d.replace(/-?\d+(\.\d+)?/g, () => {
        const val = nums[i++]
        if (i % 2 === 1) {
            return cx + (val - cx) * scaleX
        } else {
            return cy + (val - cy) * scaleY
        }
    })

    el.setAttribute("d", newD)
}

function resizeText(el, box, dy) {
  const fontSize = parseFloat(el.getAttribute("font-size")) || 16
  const newSize = Math.max(8, fontSize + dy * 0.2)
  el.setAttribute("font-size", newSize)
}
