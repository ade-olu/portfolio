// Glob of SVG layers keyed by file name, e.g. art["sidebar-line-1"]
export function byName(files: Record<string, string>) {
  return Object.fromEntries(
    Object.entries(files).map(([path, src]) => [
      path.slice(path.lastIndexOf("/") + 1, -".svg".length),
      src,
    ]),
  );
}
