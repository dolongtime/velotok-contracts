# 原包引用解析与副本差异

状态：已逐文件核验。原包有 5 条 WORKSTREAM.docs 引用找不到同名文件；本适配层提供实际路径，不改原文件或原清单。

| 工作流 | 原请求文件 | 实际 canonical 文件 |
|---|---|---|
| Program | 245-v1.9-Addendum-E-Architecture-Decisions.md | 245-v1.9-Addendum-D-Architecture-Decisions.md |
| Contracts | 231-v1.9-Addendum-E-Protocol-Egress-Privacy-Recovery.md | 231-v1.9-Addendum-D-Protocol-Egress-Privacy-Recovery.md |
| Desktop | 181-Detect-Repair-ReDetect-and-Visible-Repair-Receipt.md | 181-Detect-Repair-ReDetect-and-Repair-Receipt.md |
| QA | 192-Runtime-Safety-Regression-Corpus.md | 192-CC-Runtime-Safety-Derived-Regression-Corpus.md |
| QA | 246-v1.9-Addendum-E-Backlog-and-Release-Acceptance.md | 246-v1.9-Addendum-D-Backlog-and-Release-Acceptance.md |

245、231、246 的实际文件保留 D 版文件名；不能仅改名冒充 E。E 的补充文档为 248–260，其中架构决策为 258，backlog/验收为 259。新生成的 `WORKSTREAM.resolved.json` 同时列入 E 补充，作为阅读索引，不替代原 WORKSTREAM。

对 107 份角色包副本比较：101 份与 canonical 一致，6 份存在 D/E 标记或标题差异。详见 reference-audit.json。角色原件保留；读取解析索引指向的 canonical 内容，并结合 E 补充。不能由哈希匹配推断这些引用已经无缺陷。

Contracts role-pack 中的 contracts/ 是输入快照。日后真正的跨仓契约以 velotok-contracts 中经过审查并版本化的实现为准；Portal、Desktop、Egress 不独立修改各自输入快照冒充新契约权威。
