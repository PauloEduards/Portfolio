import fs from "node:fs";
import { defineConfig } from "vitest/config";

// No Windows, o terminal do VS Code às vezes abre a pasta como "c:\..." (letra
// minúscula). Isso faz o Vitest carregar dois módulos internos duplicados e
// quebrar com "Cannot read properties of undefined (reading 'config')".
// realpathSync.native devolve o caminho com a grafia real ("C:\...").
const raiz = fs.realpathSync.native(process.cwd());

export default defineConfig({
  root: raiz,
  resolve: {
    alias: { "@": raiz },
  },
  test: {
    environment: "node",
    include: ["**/*.test.ts"],
    exclude: ["node_modules/**", ".next/**"],
  },
});
