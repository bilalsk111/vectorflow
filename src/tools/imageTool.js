import { svg } from "../canvas/svgCanvas"

const SVGNS = "http://www.w3.org/2000/svg"

let imageURL = null
let pendingImage = false

const imageTool = {
  onMouseDown(e) {
    if (!pendingImage || e.target !== svg) return

    const img = document.createElementNS(SVGNS, "image")
    img.setAttribute("href", imageURL)
    img.setAttribute("x", e.offsetX)
    img.setAttribute("y", e.offsetY)
    img.setAttribute("width", 200)
    img.setAttribute("height", 200)
    img.style.pointerEvents = "all"

    svg.appendChild(img)

    pendingImage = false
    imageURL = null
  }
}

export function setPendingImage(url) {
  imageURL = url
  pendingImage = true
}

export default imageTool
