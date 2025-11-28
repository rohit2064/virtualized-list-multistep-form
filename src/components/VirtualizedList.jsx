import React, { useRef, useState, useEffect, useMemo } from 'react'


// Simple virtualized list without external libs
export default function VirtualizedList() {
const total = 10000
const itemHeight = 36 // px
const containerHeight = 600 // px
const overscan = 6


// create data
const items = useMemo(() => {
return Array.from({ length: total }).map((_, i) => ({ id: i + 1, text: `Item #${i + 1}` }))
}, [total])


const totalHeight = total * itemHeight
const containerRef = useRef(null)
const [scrollTop, setScrollTop] = useState(0)


useEffect(() => {
const el = containerRef.current
if (!el) return
const onScroll = () => setScrollTop(el.scrollTop)
el.addEventListener('scroll', onScroll)
return () => el.removeEventListener('scroll', onScroll)
}, [])


const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan)
const visibleCount = Math.ceil(containerHeight / itemHeight) + overscan * 2
const endIndex = Math.min(total - 1, startIndex + visibleCount - 1)


const offsetY = startIndex * itemHeight
const visibleItems = items.slice(startIndex, endIndex + 1)


return (
<div>
<h2>Virtualized List (no external libs)</h2>
<div className="list-container" ref={containerRef} style={{ height: containerHeight }}>
<div style={{ height: totalHeight, position: 'relative' }}>
<div style={{ transform: `translateY(${offsetY}px)` }}>
{visibleItems.map((it) => (
<div key={it.id} className="list-item" style={{ height: itemHeight }}>
<div className="item-id">{it.id}</div>
<div className="item-text">{it.text} — {longText(it.id)}</div>
</div>
))}
</div>
</div>
</div>
<p className="helper">Total items: {total}. Rendered: {visibleItems.length}. Scroll to see smooth virtualization.</p>
</div>
)
}


function longText(id) {
// add some variety so items have different widths/heights when styled
return `Some details for ${id}`
}