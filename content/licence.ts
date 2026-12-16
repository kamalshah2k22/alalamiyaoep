import { ph } from "./_helpers";

/**
 * OEP licence. Every value stays a placeholder until the owner supplies it from
 * the licence certificate. Never invent a number.
 */
export const licence = {
  number: ph("[to be provided]", "OEP licence number from the certificate."),
  authority: ph(
    "Bureau of Emigration & Overseas Employment, Government of Pakistan",
    "Confirm the issuing authority as written on the licence.",
  ),
  status: ph("Status to be confirmed", "For example: Valid. Confirm against the official register."),
  validUntil: ph("[to be provided]", "Licence expiry or renewal date."),
  verifyUrl: ph("https://beoe.gov.pk", "Confirm the exact official page where the public can verify an OEP licence."),
  statement:
    "Al Alamiya is a privately owned overseas employment promoter licensed to recruit workers in Pakistan for employment abroad. It is not a government body.",
};
