// Glob of SVG layers keyed by file name, e.g. art["sidebar-line-1"]
export function byName(files: Record<string, string>) {
  return Object.fromEntries(
    Object.entries(files).map(([path, src]) => [
      path.slice(path.lastIndexOf("/") + 1, -".svg".length),
      src,
    ]),
  );
}

// Masks a full-size layer with a shape that sits at [top, right, bottom, left] %
export function maskAt(
  src: string,
  [top, right, bottom, left]: [number, number, number, number],
) {
  return {
    maskImage: cssUrl(src),
    maskSize: `${100 - left - right}% ${100 - top - bottom}%`,
    maskPosition: `${(left / (left + right)) * 100}% ${(top / (top + bottom)) * 100}%`,
    maskRepeat: "no-repeat",
  };
}
