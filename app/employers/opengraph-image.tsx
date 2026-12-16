import { ogSize, renderOg } from "@/lib/og";

export const alt = "Manpower for Gulf employers, recruited in Pakistan";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ label: "For employers", title: "Manpower for Gulf employers, recruited in Pakistan" });
}
