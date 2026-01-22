// @ts-check
import { defineConfig } from '@vivliostyle/cli';

import { VFM } from "@vivliostyle/vfm";
import rehypeMermaid from "rehype-mermaid";

export default defineConfig({
  documentProcessor: /** @type {(option: import("@vivliostyle/vfm").StringifyMarkdownOptions, metadata: import("@vivliostyle/vfm").Metadata) => import("unified").Processor} */ (
    (config, metadata) => {
      return VFM(config, metadata)
        .use(/** @type {any} */(rehypeMermaid), { strategy: 'img-png' });
    }
  ),
  title: "Moonrepoを使った多言語モノレポ環境",
  author: "UtaktaKyosui",
  language: "japanese",
  theme: [
    "@vivliostyle/theme-techbook@^2.0.1",
    "./custom.css",
  ],
  browser: "chrome@143.0.7499.42",
  image: "ghcr.io/vivliostyle/cli:10.3.0",
  entryContext: "paper",
  entry: [
    { path: "01_toc.md", rel: "contents" },
    "02_introduction.md",
    "03_setup.md",
    // "03_vfm-guide.md",
    // "04_features.md",
    // "05_examples.md",
    // "06_styling-guide.md",
    // "07_advanced-features.md",
    // "08_page-design.md",
    // "09_distribution.md",
  ],
  // toc: {
  //   sectionDepth: 1,
  //   "title": "目次"
  // },
  cover: {
    src: 'cover.webp',
  }
});
