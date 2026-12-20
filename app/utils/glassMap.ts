const maps = new Map<string, string>();

// Edge width that bends, in px
const bendWidth = 12;

// Map for feDisplacementMap: red bends sideways, green up and down, gray stays put
export function glassMap(width: number, height: number) {
  const key = `${width}x${height}`;
  const saved = maps.get(key);
  if (saved) return saved;

  const scale = 2;
  const canvas = document.createElement("canvas");
  canvas.width = width * scale;
  canvas.height = height * scale;
  const context = canvas.getContext("2d");
  if (!context) return "";

  const image = context.createImageData(canvas.width, canvas.height);
  const radius = height / 2;
  for (let row = 0; row < canvas.height; row++) {
    for (let col = 0; col < canvas.width; col++) {
      // From the pill's center line, so the round ends bend toward the middle
      const x = (col + 0.5) / scale - width / 2;
      const y = (row + 0.5) / scale - radius;
      const endX = Math.sign(x) * Math.max(0, Math.abs(x) - width / 2 + radius);
      const distance = Math.hypot(endX, y) || 1;
      const strength = Math.min(
        1,
        Math.max(0, 1 - (radius - distance) / bendWidth),
      );
      const bend = (127 * strength ** 2) / distance;
      const pixel = (row * canvas.width + col) * 4;
      image.data[pixel] = 128 - endX * bend;
      image.data[pixel + 1] = 128 - y * bend;
      image.data[pixel + 2] = 128;
      image.data[pixel + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);

  const url = canvas.toDataURL();
  maps.set(key, url);
  return url;
}
