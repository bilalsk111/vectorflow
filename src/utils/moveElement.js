export function moveElement(el, x, y) {
  const type = el.tagName.toLowerCase()

  if (type === "rect" || type === "image") {
    el.setAttribute("x", x)
    el.setAttribute("y", y)
  } else if (type === "circle") {
    el.setAttribute("cx", x)
    el.setAttribute("cy", y)
  } else if (type === "path") {
    const bbox = el.getBBox()
    const dx = x - bbox.x
    const dy = y - bbox.y
    // Pencil/Path ke liye translate use karein
    el.setAttribute("transform", `translate(${dx}, ${dy})`)
  } else if (type === "polygon") {
    const bbox = el.getBBox()
    const dx = x - bbox.x
    const dy = y - bbox.y
    for (let i = 0; i < el.points.numberOfItems; i++) {
      const p = el.points.getItem(i)
      p.x += dx
      p.y += dy
    }
  }
}