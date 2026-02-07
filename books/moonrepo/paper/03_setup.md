# 第1章: 初期設定

今回の環境を整えるうえで、
いくつかのツールを導入します。

- `proto`
- `Node.js`
- `pnpm`
- `git`
- `moon`（本書において、これを `Moonrepo` と呼称する）

を今回使用します。
これらには入れる順番があるので、
以下の順番で入れてください。

```sh
apt-get install git unzip gzip xz-utils
bash <(curl -fsSL https://moonrepo.dev/install/proto.sh)
```
まず、この時点で、
`proto`と`git`はインストールされました。

ここからですが、
`Node.js`と`pnpm`の導入についてですが、
これは、後述するモノレポのセットアップ途中に導入します。

以下のようなコマンドを打ちます。

```sh
proto install node --pin local
proto install pnpm --pin local
```

今回は、`proto` を使って、
それらのツールの導入と
バージョン管理をします。
これは`Moonrepo`と組み合わせて利用することが公式から推奨されているためです。

この際、これらのコマンドを実行したディレクトリで、
`.prototools`というファイルが作成されます。
これは `proto` がバージョン管理するうえで必要なファイルであるため、
削除せず、維持しておいてください。

### 第2章: `Moonrepo`の紹介

`Moonrepo`は、モノレポの開発環境を構築するためのツールです。
今回は、実際にモノレポを構築しながら、`Moonrepo`の機能を紹介していきます。

### `Workspace`の作成

Moonrepo は`Workspace`の初期化を行う必要があります。

```sh
moon init
```

Moonrepo の初期化が完了すると、
`.moon`ディレクトリが作成されます。
また、その中に`workspace.yaml`ファイルが作成されます。

今回は、以下の技術構成の Web アプリケーションを開発することとしましょう。

```mermaid
flowchart TB
    subgraph Frontend
        User[利用者画面<br/>Next.js + TypeScript<br/>TailwindCSS + shadcn/ui]
        Admin[管理者画面<br/>Next.js + TypeScript<br/>TailwindCSS + shadcn/ui]
    end

    subgraph Backend
        API[Backend API<br/>Loco / Rust]
    end

    User --> API
    Admin --> API
```

<div style="break-after: page;"></div>

Moonrepo の初期化が完了したあと、
以下のようにディレクトリを作成してください。

```sh
mkdir -p src/{frontend/{user,admin},backend,packages}
```

そうすると、
以下のディレクトリ構造が作成されます。

```sh
src/
├── frontend
│   ├── user
│   └── admin
├── backend
└── packages
```

上記の技術スタックだと、`packages` に配置するものとして、
以下の 3 つが考えられます。

- TypeScript
- shadcn/ui のコンポーネント
- React
- Next.js

理由ですが、**基本的に不変かつ共通して扱うもの**だからです。

加えて、Web アプリケーションの挙動を決定するほどの設定ファイルがないことも理由です。

よほどのことがない限りは、これらを大きく変更することはないでしょう。

<div style="break-after: page;" />

### `packages`の整備

さて、`packages`ディレクトリに配置するものは決まったので、
それぞれのディレクトリに配置していきます。

```sh
cd packages
mkdir {typescript,shadcn-ui,react,nextjs}
```

そうすると、以下のディレクトリ構造が作成されます。

```sh
packages/
├── typescript
├── shadcn-ui
└── react
└── nextjs
```

それぞれのディレクトリに、以下のコマンドを実行してください。

```sh
pnpm init -y
```

そうしたら、それぞれのディレクトリで
パッケージを導入してください。

