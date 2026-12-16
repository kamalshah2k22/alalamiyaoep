export type WhatsAppAudience = "employer" | "jobSeeker" | "general";

export function audienceForPath(pathname: string): WhatsAppAudience {
  if (pathname.startsWith("/employers")) return "employer";
  if (pathname.startsWith("/job-seekers")) return "jobSeeker";
  return "general";
}

export function whatsappHref(number: string, message: string): string {
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}
