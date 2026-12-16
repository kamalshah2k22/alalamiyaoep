import { ogSize, renderOg } from "@/lib/og";

export const alt = "Working abroad, one clear step at a time";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ label: "For job seekers", title: "Working abroad, one clear step at a time" });
}
