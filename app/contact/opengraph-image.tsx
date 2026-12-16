import { ogSize, renderOg } from "@/lib/og";

export const alt = "Talk to our Islamabad office";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({ label: "Contact", title: "Talk to our Islamabad office" });
}
