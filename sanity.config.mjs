import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
// 必须用 default 导入，且 photo 必须是 schema 对象本身，不能是模块包装
import photoSchema from "./src/sanity/schemaTypes/photo";

export default defineConfig({
  // basePath 由 astro.config.mjs 的 studioBasePath 注入，不要在这里写
  projectId: import.meta.env.PUBLIC_SANITY_PROJECT_ID ?? process.env.PUBLIC_SANITY_PROJECT_ID ?? "4vumjzlc",
  dataset: import.meta.env.PUBLIC_SANITY_DATASET ?? process.env.PUBLIC_SANITY_DATASET ?? "production",
  plugins: [structureTool()],
  schema: {
    types: [photoSchema],
  },
});