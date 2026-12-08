/** 77089740484 → «+7 708 974 04 84». */
export function formatPhone(digits: string) {
  const d = digits.replace(/\D/g, "");
  return `+${d[0]} ${d.slice(1, 4)} ${d.slice(4, 7)} ${d.slice(7, 9)} ${d.slice(9, 11)}`;
}

/** «+7 708 974 04 84» → «tel:+77089740484». */
export function telHref(phone: string) {
  return `tel:+${phone.replace(/\D/g, "")}`;
}
