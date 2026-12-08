import { fileURLToPath } from "node:url";

import { defineConfig } from "vitest/config";

/**
 * Тесты логики без браузера: схемы, форматирование, сервисы.
 * `server-only` в тестах подменяется пустым модулем — как это делает
 * сборщик Next.js для серверного кода.
 */
export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
      "server-only": fileURLToPath(
        new URL("./node_modules/server-only/empty.js", import.meta.url),
      ),
    },
  },
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
});
