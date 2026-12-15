# velotok-contracts — 规格启动骨架

状态：SPECIFICATION_INPUTS_ONLY_IMPLEMENTATION_NOT_RUN。

这不是已完成的产品源码。原角色包保存在 docs/bootstrap/addendum-e/，字节内容与原 SHA256 清单保持一致。经解析的阅读索引与主规格摘录在 docs/requirements/。

先阅读 AGENTS.md 与 docs/ORCA-ADOPTION.md。运行 `bash scripts/orca-setup.sh` 仅验证规格文件与摘要；不安装依赖、不调用模型、不联网、不运行产品、不创建 Git 仓库。

确认目录是新仓库、无上层 Git，审查这些初始文件后，单独初始化本仓库并创建首个提交。把该提交作为 Orca 工作区起点。setup 和 orca.yaml 必须在选中起点提交内，才会出现在新 worktree。

后续由 CC 根据本仓库规范选择最小构建入口，添加锁文件、适用检查和真实 setup 命令，经 CX 独立审查。尚未存在的 npm/cargo/go 命令不能当作已跑通。

实施在独立工作树完成；CX 从待审具体 commit 创建另一个审查工作树；人工最终合并。Windows 专属验收在真实 Windows 测试环境执行并记录。
