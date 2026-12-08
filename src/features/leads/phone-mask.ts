/**
 * Маска телефона в форме: «+7 (708) 974-04-84». Код страны дописывается сам;
 * вставка «8 708 974 04 84» или «+77089740484» даёт тот же результат.
 * На сервере номер всё равно проверяется и приводится к +77089740484.
 */
export function formatPhoneInput(raw: string) {
  const typed = raw.trim();
  let digits = typed.replace(/\D/g, "");

  if (typed.startsWith("+7")) digits = digits.slice(1);
  else if (digits.length === 11 && /^[78]/.test(digits))
    digits = digits.slice(1);
  // Привычная «восьмёрка» первым символом — это не цифра номера
  else if (digits === "8") digits = "";

  digits = digits.slice(0, 10);
  if (!digits) return typed ? "+7 " : "";

  const code = digits.slice(0, 3);
  let result = `+7 (${code}`;
  if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
  if (digits.length > 6) result += `-${digits.slice(6, 8)}`;
  if (digits.length > 8) result += `-${digits.slice(8, 10)}`;
  return result;
}
