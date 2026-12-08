import { Inter, Montserrat, Poppins } from "next/font/google";

/*
 * Шрифты сайта. next/font скачивает файлы при сборке и отдаёт их с нашего
 * домена: браузер посетителя не обращается к Google.
 */

/**
 * Заголовки, латиница. В Poppins нет кириллицы, поэтому автоматический
 * запасной шрифт отключён: иначе русские буквы перехватит Arial, а не Montserrat.
 */
export const poppins = Poppins({
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
  adjustFontFallback: false,
});

/** Заголовки, кириллица: подхватывает буквы, которых нет в Poppins. */
export const montserrat = Montserrat({
  subsets: ["cyrillic"],
  variable: "--font-montserrat",
});

/** Основной текст. */
export const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
});

/** Классы с CSS-переменными всех шрифтов — для корневого `<html>`. */
export const fontVariables = [
  poppins.variable,
  montserrat.variable,
  inter.variable,
].join(" ");
