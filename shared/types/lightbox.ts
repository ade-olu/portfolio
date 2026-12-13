export interface LightboxItem {
  src: string;
  alt: string;
  name: string;
  // Click to zoom to 100% and drag around, for detailed images like the flowchart
  zoom?: boolean;
}
