import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: { "@": path.resolve(import.meta.dirname) },
  },
  test: {
    // Com globals, describe/it/expect vêm do próprio runner em vez de um
    // `import from "vitest"` nos testes. Isso evita um bug no Windows: com o
    // terminal aberto em "c:\..." (minúsculo, comum no VS Code), o import
    // carregava uma segunda cópia do Vitest e todo teste falhava com
    // "Cannot read properties of undefined (reading 'config')".
    globals: true,
    environment: "node",
    include: ["**/*.test.ts"],
    exclude: ["node_modules/**", ".next/**"],
  },
});
