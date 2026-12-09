// Копирует воркер MapLibre в public/vendor/. После сборки Next.js библиотека
// не находит воркер рядом с собой, поэтому карта берёт его по адресу
// /vendor/maplibre-gl-worker-<версия>.mjs (см. src/components/ui/map-embed.tsx).
// Запускается после установки зависимостей и перед сборкой.
import {
  copyFileSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
} from "node:fs";

const root = new URL("../", import.meta.url);
const pkg = new URL("node_modules/maplibre-gl/", root);
const { version } = JSON.parse(
  readFileSync(new URL("package.json", pkg), "utf8"),
);
const vendor = new URL("public/vendor/", root);
const name = `maplibre-gl-worker-${version}.mjs`;

mkdirSync(vendor, { recursive: true });
// Воркеры прошлых версий больше не нужны
for (const file of readdirSync(vendor)) {
  if (file.startsWith("maplibre-gl-worker-") && file !== name) {
    rmSync(new URL(file, vendor));
  }
}
copyFileSync(
  new URL("dist/maplibre-gl-worker.mjs", pkg),
  new URL(name, vendor),
);
console.log(`MapLibre: воркер ${name} скопирован в public/vendor/`);
