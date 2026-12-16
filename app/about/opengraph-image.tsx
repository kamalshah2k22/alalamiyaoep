import { ogSize, renderOg } from "@/lib/og";

export const alt = "A recruitment agency built on careful work";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ label: "About us", title: "A recruitment agency built on careful work" });
}
