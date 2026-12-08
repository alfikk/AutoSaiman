/**
 * Приёмка ТЗ, раздел 12: в тексте сайта не осталось шаблонных слов из макета.
 *
 * Проверяет файлы контента `src/content/*.json` и, если проект собран,
 * готовые страницы `.next/server/app/**\/*.html` — то, что увидит посетитель,
 * включая title, description и alt. Код скриптов на страницах не проверяется.
 *
 * Запуск: `pnpm check:content` (после `pnpm build`, в CI — так же).
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import process from "node:process";

const root = process.cwd();

const banned = [
  // ТЗ, раздел 12
  "{{",
  "sitename",
  "London",
  "Lorem",
  "Range Rover",
  "Quick Links",
  // Шаблонные тексты и пометки из макета и вёрстки
  "TODO",
  "Jenny Wilson",
  "Charlie Johnson",
  "New York",
  "Experience working with",
  "Budget Deal",
  "View Details",
  "Всемираня",
];

function* filesIn(dir, extension) {
  if (!existsSync(dir)) return;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* filesIn(path, extension);
    else if (entry.name.endsWith(extension)) yield path;
  }
}

/** Текст страницы без `<script>` и `<style>`: разметка и атрибуты остаются. */
function readText(file) {
  const raw = readFileSync(file, "utf8");
  return file.endsWith(".html")
    ? raw.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, " ")
    : raw;
}

function findBanned(file) {
  const text = readText(file);
  const lower = text.toLowerCase();
  const found = [];
  for (const word of banned) {
    const needle = word.toLowerCase();
    for (
      let index = lower.indexOf(needle);
      index !== -1;
      index = lower.indexOf(needle, index + needle.length)
    ) {
      const line = text.slice(0, index).split("\n").length;
      const context = text
        .slice(Math.max(0, index - 40), index + needle.length + 40)
        .replace(/\s+/g, " ")
        .trim();
      found.push(`${relative(root, file)}:${line}  «${word}»  …${context}…`);
    }
  }
  return found;
}

const contentFiles = [...filesIn(join(root, "src/content"), ".json")];
const pages = [...filesIn(join(root, ".next/server/app"), ".html")];
const findings = [...contentFiles, ...pages].flatMap(findBanned);

console.log(
  `Проверено: файлов контента — ${contentFiles.length}, страниц сборки — ${pages.length}.`,
);
if (pages.length === 0) {
  console.log(
    "Сборки нет: страницы не проверены. Запустите pnpm build, затем pnpm check:content.",
  );
}

if (findings.length > 0) {
  console.error(`\nНайдены шаблонные тексты (${findings.length}):`);
  for (const finding of findings) console.error(`  ${finding}`);
  process.exit(1);
}

console.log("Шаблонных текстов нет.");
