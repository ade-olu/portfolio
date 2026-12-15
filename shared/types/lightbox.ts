export interface LightboxItem {
  src: string;
  alt: string;
  name: string;
  // A phone screen: corners follow the phone rule (16 on 240) instead of the web screen rule
  phone?: boolean;
}
