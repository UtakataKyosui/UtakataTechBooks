# Mermaid記法の画像サイズ制御方法 - 調査結果

## 現在のプロジェクト設定

- **使用プラグイン**: `rehype-mermaid` v3.0.0
- **処理戦略**: `img-png`（Mermaid図をPNG画像として生成）
- **設定ファイル**: `vivliostyle.config.js`
- **カスタムCSS**: `custom.css`（現在Mermaid用の設定なし）

## サイズ制御の方法

### 方法1: Mermaidディレクティブ（図ごとに制御）

Markdownファイル内のMermaidブロックに直接記述する方法。

```mermaid
%%{init: { "flowchart": { "useMaxWidth": false, "diagramPadding": 20 } } }%%
flowchart TB
    A --> B
```

**主要なオプション:**
| オプション | 説明 | デフォルト値 |
|-----------|------|-------------|
| `useMaxWidth` | `true`: 幅100%でスケール、`false`: 絶対サイズ | `true` |
| `diagramPadding` | 図全体のパディング | 20 |
| `nodeSpacing` | ノード間の水平/垂直スペース | 50 |
| `rankSpacing` | 異なるレベル間のスペース | 50 |
| `width` | 幅を明示的に指定（sequenceDiagram等） | - |

**例: 大きめの図を作る場合**
```mermaid
%%{init: { "flowchart": { "useMaxWidth": false, "nodeSpacing": 100, "rankSpacing": 100 } } }%%
flowchart TB
    ...
```

### 方法2: CSSで制御（custom.cssに追加）

すべてのMermaid図に統一したスタイルを適用する方法。

```css
/* Mermaid図のサイズ制御 */
.mermaid, img[id^="mermaid-"] {
  max-width: 100%;
  height: auto;
  display: block;
  margin: 1em auto;
}

/* 特定のサイズに固定したい場合 */
img[id^="mermaid-"] {
  width: 80%;  /* 紙面幅の80%に */
  max-width: 600px;  /* 最大幅を制限 */
}

/* ページ改ページの制御 */
figure:has(img[id^="mermaid-"]) {
  page-break-inside: avoid;
}
```

### 方法3: rehype-mermaidの設定変更

`vivliostyle.config.js` で `rehype-mermaid` のオプションを調整。

```javascript
.use(rehypeMermaid, {
  strategy: 'img-png',
  mermaidConfig: {
    flowchart: {
      useMaxWidth: true,
      diagramPadding: 20,
    },
    theme: 'default',
  }
})
```

### 方法4: HTMLで直接ラップ

Markdown内でHTMLを使って個別に制御。

```html
<div style="width: 80%; margin: 0 auto;">

```mermaid
flowchart TB
    A --> B
```

</div>
```

## 推奨アプローチ

1. **全体的なサイズ調整**: `custom.css` にスタイルを追加
2. **図ごとの微調整**: Mermaidディレクティブを使用
3. **グローバル設定**: `vivliostyle.config.js` の `mermaidConfig` を設定

## 実装手順

### Step 1: custom.cssにMermaidスタイルを追加

```css
/* Mermaid図のデフォルトスタイル */
img[id^="mermaid-"] {
  max-width: 100%;
  width: auto;
  height: auto;
  display: block;
  margin: 1em auto;
}
```

### Step 2: 必要に応じて個別の図にディレクティブを追加

`paper/03_setup.md` の既存のMermaid図に適用：

```mermaid
%%{init: { "flowchart": { "useMaxWidth": false } } }%%
flowchart TB
    ...
```

### Step 3: vivliostyle.config.jsにグローバル設定を追加（オプション）

```javascript
.use(rehypeMermaid, {
  strategy: 'img-png',
  mermaidConfig: {
    flowchart: {
      useMaxWidth: true,
      diagramPadding: 30,
    }
  }
})
```

## 参考リンク

- [Mermaid Config Schema](https://mermaid.js.org/config/schema-docs/config.html)
- [Mermaid Directives](https://mermaid.js.org/config/directives.html)
- [Flowchart Diagram Config](https://mermaid.js.org/config/schema-docs/config-defs-flowchart-diagram-config.html)
- [rehype-mermaid](https://github.com/remcohaszing/rehype-mermaid)
