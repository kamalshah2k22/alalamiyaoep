import { ogSize, renderOg } from "@/lib/og";

export const alt = "Skilled Pakistani workers for employers across the Gulf";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOg({
    label: "Overseas employment promoter",
    title: "Skilled Pakistani workers for employers across the Gulf",
  });
}
