import type { H3Event } from "h3";

// Checked in this order, since iPhones and iPads also mention Mac
const devices: [RegExp, string][] = [
  [/iPhone/, "iPhone"],
  [/iPad/, "iPad"],
  [/Android/, "Android"],
  [/Windows/, "Windows"],
  [/CrOS/, "Chromebook"],
  [/Macintosh/, "Mac"],
  [/Linux/, "Linux"],
];

// Vercel sends city names URL-encoded
function decodeCity(city = "") {
  try {
    return decodeURIComponent(city);
  } catch {
    return "";
  }
}

// Rough place and device, from what comes with every request
export function visitorInfo(event: H3Event) {
  const userAgent = getRequestHeader(event, "user-agent") ?? "";
  return {
    city: decodeCity(getRequestHeader(event, "x-vercel-ip-city")),
    country: getRequestHeader(event, "x-vercel-ip-country") ?? "",
    device: devices.find(([pattern]) => pattern.test(userAgent))?.[1] ?? "",
  };
}
