const gap = 16;
const edge = 8;

// Below right of the pointer, switching sides when the window runs out
export function labelSpot(x: number, y: number, width: number, height: number) {
  const room = document.documentElement.clientWidth - edge;
  const left = x + gap + width > room && x - gap - width >= edge;
  const above = y + gap + height > window.innerHeight - edge;
  return {
    x: left ? x - gap - width : x + gap,
    y: above ? y - edge - height : y + gap,
  };
}
