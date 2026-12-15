# Wave 0：Portal Runtime Slot 初始投影

状态：`0.1.0` 契约候选，未发布。项目 `velotok-contracts`；隔离工作树分支 `contracts/wave-0-portal-slot`，base `e41a1f8d9180dcb910e8724ec6c82453933f413a`。CC 根据任务所附文本起草；CX 应用文件、生成产物、运行检查并独立审查同一版本。本交付仅限本仓库契约，不修改快照、原始校验和、Orca 设置、外部仓库或真实数据。

## 来源与兼容性

- `docs/requirements/schema-inputs/runtime-slot.schema.json` 是 RuntimeSlot 的输入快照。候选 schema 的根标题改为 `RuntimeSlot` 用于生成类型；JSON 字段、类型、状态枚举、必填集合及封闭对象约束保持不变。唯一的数据约束收紧是 `generation` 在原有整数下界 `1` 上增加 JS 最大安全整数上界 `9007199254740991`（含）。依赖更大 generation 的消费者必须先核查并迁移，不得截断、舍入或悄悄重编号。该收紧相对快照有潜在破坏性，不是可无条件替换的补丁。
- `docs/requirements/schema-inputs/subscription-lifecycle.schema.json` 仅提供完整状态枚举 `PENDING`、`ACTIVE`、`PAST_DUE`、`GRACE`、`CANCELED`、`EXPIRED`。`SubscriptionSlotAuthorization` 是新增的封闭契约，不替代生命周期记录，也不接受旧订单或付款记录作为授权事实。
- 变更与发布按 `docs/requirements/documents/150-Shared-Contracts-Codegen-and-Change-Control.md` 执行。快照不是已发布契约；跨仓库只能采用已评审、已版本化并经人工批准的 contracts 修订，不手改生成模型。

## 可信输入、消费规则与输出

Portal 服务端只通过可信内部调用路径从权威来源接收 `SubscriptionSlotAuthorization`。`source` 必须精确为 `RUNTIME_SLOT_SUBSCRIPTION`；该字段区分模型，不证明身份、来源或授权。不可将任意外部请求提供的对象视为授权事实，即使它通过 schema 校验。输入仅用于初始投影，不用于更新既有 Slot。

九个字段均必填：`organization_id`、`subscription_id`、`entitlement_id`、`source`、`subscription_state`、`valid_from`、`valid_until`、`slot_id`、`generation`。最后两个字段绑定该授权下已经确认分配的唯一 Slot 标识及其代次；服务端须确认分配确属该组织、订阅与权益，不能用请求参数替换，也不能由投影自行分配或递增代次。时间边界都采用 RFC 3339 UTC `Z` 形式（大写 `T` 和 `Z`，可带 1–3 位小数秒，精确到毫秒，排除闰秒）。结构校验使用 JSON Schema 2020-12、Ajv2020 strict 和 `ajv-formats` 完整模式：`format: date-time` 检查日期和时间的合法性，`pattern` 限定 UTC 表示。

结构校验之后，Portal 必须用独立于输入的认证上下文与可信服务端时钟做以下检查。任何检查失败或无法确认时均不投影：

1. `organization_id` 必须等于当前已认证且获准操作的组织，且当前授权及分配事实可确认。
2. 只有 `subscription_state == ACTIVE` 才可能通过。其他已知状态（包括 `GRACE`）及任何未识别、未明确覆盖的状态一律失败关闭，不回退为旧订单授权。
3. 以时间点比较，先要求严格有序 `valid_from < valid_until`，再要求 `valid_from <= now < valid_until`。使用毫秒时间点进行比较；不能可靠解释或比较的时间值应拒绝。起点可用，截止瞬间不可用。

通过后，仅对尚不存在的 Slot 作初始投影。输出恰好是 `slot_id`、`entitlement_id`、`status`、`generation`：标识与代次来自已确认的绑定，`status` 固定为 `AVAILABLE`。不得覆盖既有 Slot 的状态或代次；若无法确认这是初始投影，则不得按此路径写入。订阅 `ACTIVE` 与 Slot `ACTIVE` 是不同状态域；Slot `ACTIVE` 仅是快照中的 Slot 状态。任何授权输入或投影输出都不授予 `READY`。

## 夹具及验收边界

- `fixtures/portal-slot/valid.json` 包含 Slot 形状正例（含 `ACTIVE` 和安全整数上界），以及固定时刻 `2030-01-15T12:00:00Z` 恰逢带毫秒的有效期起点的初始投影正例。上下文中的组织和时钟是合成的 Portal 侧输入，不是授权对象的字段。
- `fixtures/portal-slot/invalid.json` 的 `structural` 拒绝未知状态、旧订单及旧来源、缺字段、额外字段、无时区或非 UTC 表示、非法日期、超界和非整数代次。测试要求指定的 Ajv 关键词及字段路径出现，不要求错误列表只有这些项。
- 同一文件的 `semantic` 全部应通过授权 schema：组织不匹配、截止瞬间、未来起点、反向或零长度窗口、`GRACE` 均应由 Portal 拒绝。`expected_rejection` 是消费者验收标签，不是公开 API 错误码。仓库测试只核验样例结构、上下文约定、标签覆盖及四字段输出形状；这些静态检查不执行 Portal 授权、分配或写入，也不能代替消费者运行同一契约提交的用例。
- 延后范围：单槽分配与容量事务、并发和持久化验收、Device、Egress、Ready Lease、OpenAPI、events、Rust/Go 生成及真实跨仓库集成。Portal 业务实现不在本仓库。

## 本地命令与交接

候选文件包括 `package-lock.json`、`generated/typescript/index.d.ts` 和`package.json`、`schemas/runtime-slot.schema.json`、`schemas/subscription-slot-authorization.schema.json`、`scripts/generate-types.mjs`、`tests/portal-slot-contract.test.mjs`、`fixtures/portal-slot/valid.json`、`fixtures/portal-slot/invalid.json`、`docs/integrations/PORTAL-SLOT-PROJECTION.md`。仅使用本地 npm，包为 private，不发布。使用 Node `>=24` 和 `package.json` 精确指定的直接开发依赖，从本工作树运行：

1. `npm ci --ignore-scripts --no-audit --no-fund` 使用锁文件安装构建依赖。
2. `npm run generate` 按 RuntimeSlot、SubscriptionSlotAuthorization 的固定顺序生成入口 `generated/typescript/index.d.ts`（`package.json` 的 `types` 指向此文件）。该文件由 CX 实际生成，与候选契约一并审查，不手改。
3. `npm run check` 先在内存中重新生成并逐字节比对产物，有缺失或漂移即失败；接着运行 `npm test` 和 `tsc --target ES2022 --strict --skipLibCheck false --noEmit generated/typescript/index.d.ts`。检查不修改工作树，也不会修复漂移。

CX 在交接回执记录候选 SHA、工具版本及实际结果。Portal 语义测试由 Portal 消费者执行。契约 PR 与人工合并批准在集成交接阶段完成；独立审查不代替人工批准，不自动合并。

回滚：尚未集成时撤回候选提交；已在评审环境接入时停止使用该投影路径，并将消费者与生成模型一并恢复到先前批准的契约版本。若还没有先前版本可用，则维持投影关闭。不得以退回旧订单授权、放宽代次约束或绕过 Ready 门禁作为回滚办法。
