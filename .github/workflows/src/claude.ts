// @ts-nocheck
import { Workflow, Job } from "ghats";

const claudeReviewJob = new Job("claude-review", {
    name: "Claude Code Review",
    runsOn: "ubuntu-latest",
    permissions: {
        contents: "write",
        "pull-requests": "write",
        issues: "write"
    }
})
    .uses("actions/checkout@v4", { with: { "fetch-depth": 0 } })
    .uses("anthropics/claude-code-action@v1", {
        with: {
            anthropic_api_key: "${{ secrets.ANTHROPIC_API_KEY }}",
            allowed_tools: "Bash(gh:*),Read,Edit,Write,mcp__github__*",
            direct_prompt: `このPRの変更内容をレビューしてください。以下の観点で日本語でレビューコメントを作成してください：

## レビュー観点
- **コード品質**: ベストプラクティスに従っているか
- **バグ・セキュリティ**: 潜在的なバグやセキュリティ問題はないか
- **パフォーマンス**: パフォーマンス上の問題はないか
- **可読性・保守性**: コードは読みやすく保守しやすいか

## レビュー方法
1. まず \`gh pr view\` と \`gh pr diff\` で変更内容を確認してください
2. 問題や改善点を見つけたら、該当ファイルの該当行に対してレビューコメントを残してください
3. 改善提案には必ず以下のCommit Suggestion形式を使用してください：

\`\`\`suggestion
改善されたコード
\`\`\`

4. コメントは \`gh api\` コマンドを使ってPRレビューコメントとして投稿してください

## 注意事項
- すべてのコメントは日本語で書いてください
- 具体的で建設的なフィードバックを心がけてください
- 軽微な問題は指摘せず、重要な改善点に集中してください`
        }
    });

const claudeReview = new Workflow("Claude Code Review", {
    name: "Claude Code Review",
    on: {
        pull_request: { types: ["opened", "synchronize"] }
    },
}).addJob(claudeReviewJob);

export default claudeReview;
