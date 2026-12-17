export interface LightboxItem {
  src: string;
  alt: string;
  name: string;
  // A phone screen: corners follow the phone rule (16 on 240) instead of the web screen rule
  phone?: boolean;
  // Several phone screens side by side (swipe between them on phones); no zoom
  screens?: { src: string; alt: string }[];
}
