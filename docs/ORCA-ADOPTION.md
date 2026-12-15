# Orca 控制面与 Windows 迁移采用记录

日期：2026-12-14。状态：离线目录/文档适配已完成；Mac、Orca、GitHub 实际变更 UNVERIFIED / NOT_RUN。

## 四仓库与两个协调职责

- 采用用户选择的 Orca，替代旧规格中的 Omnigent 工具选择；只覆盖编排工具，不更改业务契约。
- 四代码仓库：velotok-contracts、velotok-portal、velotok-desktop、velotok-egress。
- program 是协调资料目录；Program Lead / Integration-QA 不另建代码仓库。
- CC 负责实现/协调；CX 在独立 worktree 审查；人工批准最终合并。
- Contracts Wave 0 先行，业务仓随后并行；保留 W4/W6/W8 与 Windows 物理机验收门禁。
- canonical、docs/bootstrap/addendum-e 与原 SHA256SUMS 都是原始证据；本文件与根 AGENTS 是用户授权的部署适配层。
- 原机器可读 orchestrator: Omnigent 仍为历史输入，不将其直接当作 Orca 配置。原 D/E 文件名差异见 REFERENCE-RESOLUTION.md，不全局替换历史文件。

## Portal 已接续的实际源码

Windows 迁移包 01-SOURCE/NodeEcho-Transit 的源码与完整 .git 已放到 velotok-portal。
原 HEAD：930d5666d2554a6a4fdddd332b080b525cb10598。
原当前分支：codex/identity-replay-observability-v1。
原 main 是较早历史，不能默认从 main 开始本轮 Portal 开发。

本次保留原业务文件、README、CLAUDE.md、Git 对象与 refs；根 AGENTS 追加适配层，新增 Orca/规格/共享工程文档。新文档尚未提交，未创建虚构提交作者。先在本地 onboarding 分支审查提交，再从该提交创建 Orca worktree。

GitHub 建议原地把 NodeEcho-Transit 改名为 velotok-portal，随后手动更新 origin。交付包保留原 origin；改名/推送尚未执行，不重新 git init，不 force push。

## 需求和已有实现

Addendum E 是演进目标，不是功能已完成的证明。先执行 136/171 保留矩阵与当前源码差距审查；不得清空旧 Portal 重建。Portal 现有 auth/RBAC/账本/支付/outbox/worker/审计等能力按原规则保留。

2026-12-14 迁移交接明确冻结 VPS 修改。本次和默认初始任务仅做本地目录、Git、规格、开发配置与差距审查。生产数据库迁移、bootstrap、真实支付、远端安装/重启/销毁均不属于 setup。

## 权限与状态

Project、cwd、Git worktree 和侧栏分组不是操作系统 ACL。每个任务只写自己的仓库 checkout；跨仓先有责任仓库、契约版本和允许路径。AMZ/UZUM 的规则和数据不得带入 VeloTok。

脚本只校验规格文件完整性。BOOTSTRAP_DOCS=VERIFIED 不等于依赖安装、编译、功能测试或生产可用。应用构建和运行验收保留 NOT_RUN，直到执行实际命令并记录证据。
