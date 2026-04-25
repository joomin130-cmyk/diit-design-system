import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  outDir: "dist",
  format: ["esm"],
  dts: true,
  sourcemap: true,
  clean: true,
  splitting: false,
  treeshake: true,
  external: ["react", "react-dom", "lucide-react", "@floating-ui/react"],
  // CSS is handled separately by lightningcss --bundle (see package.json build:lib).
  // Component .tsx files no longer import their .css; consumers must import
  // "@diit/dds/styles.css" once.
  loader: {
    ".css": "empty",
  },
  // "use client" directive는 build:lib 스크립트의 후처리(prepend)에서 추가한다.
  // esbuild가 module-level directive를 invalid로 보고 banner에 넣은 것을 strip하기 때문.
});
