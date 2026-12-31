import { defineConfig } from "tsup";
import { baseConfig } from "../../tsup.config.base";

export default defineConfig((opts) => ({
  ...baseConfig(opts),
  // solhint loads configs and plugins with require(), and the entry
  // uses `export =`, so this package must ship CommonJS.
  format: ["cjs"],
  entry: ["src/index.ts"],
}));
