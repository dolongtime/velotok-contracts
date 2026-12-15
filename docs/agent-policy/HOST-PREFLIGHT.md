# 主机条件与执行前检查

状态：ADAPTED / 文档适配已完成，实际加载与主机执行未验证。此文件定义条件判断，不授权修改系统；其中命令均为候选只读检查，未在用户主机执行。只有当前任务需要时才读取相应主机信息。

## 1. 先区分三种环境

| 环境 | 应确认的事实 |
|---|---|
| 开发与 Agent 控制主机 | 操作系统、架构、可用内存和磁盘、开发工具版本 |
| 构建或测试执行主机 | 实际运行命令的机器、容器或远端执行器及其资源边界 |
| 目标验收环境 | 产品要求的操作系统、物理设备、权限、网络与验收门禁 |

三者可以不同。Mac 上的阅读、实现、交叉编译或合成测试，不能据此标记 Windows 驱动、特权服务、安装器或实机网络验收通过。目标平台要求由当前项目决定，AMZ、UZUM 等未知项目不默认套用 Windows 或 Docker。

## 2. 条件检查与处理边界

| 条件 | 只读确认 | 可据此提出的处理 |
|---|---|---|
| 构建或多任务资源紧张 | 内存压力、峰值提交量、磁盘余量、并发数、真实失败记录 | 优先减少同时运行的重型任务、分批构建；保持测试语义与验收范围 |
| Windows 分页文件相关故障 | 当前配置、提交量与提交上限、崩溃转储要求、可用磁盘 | 按实际负载提出调整；不按“每项目固定 5 GB”推算系统分页文件 |
| 项目需要 Docker | 实际版本、后端、容器平台、磁盘占用、数据位置和必要挂载 | 依安装版本制定容量与迁移方案；不硬编码盘符、用户名或路径 |
| 项目需要 GPU/OpenCL | 硬件型号、驱动版本、实际使用路径和可复现错误 | 进行受控 CPU/GPU 对比并记录性能与覆盖差异；不统一禁用显卡 |
| 本地端口或代理故障 | 只检查本任务的端口、占用、排除范围、后端依赖及错误 | 优先选项目允许的空闲端口；系统级变更另行提出方案 |
| 网络或隐私专项任务 | 明确的接口、路由、协议、目标主机、已批准测试范围 | 按项目规格验证；不运行通用“清理所有代理、DNS、证书”脚本 |

Windows 的分页文件用于支持系统提交量及必要的崩溃转储；容量应依据峰值和实际需求判断，而非项目数量。[Microsoft 官方说明](https://learn.microsoft.com/en-us/troubleshoot/windows-client/performance/introduction-to-the-page-file)

Docker 的设置与平台、后端相关。官方设置表分别列出文件共享和磁盘镜像；VirtioFS 不是“无需虚拟机存储”的证明。当前 Windows 文档区分 WSL 2、Hyper-V 与 Docker VMM，不能把关闭 Hyper-V 当作所有机器的默认修复。执行前须核对本机版本。[Docker 设置](https://docs.docker.com/desktop/settings-and-maintenance/settings/)；[Windows 安装与后端要求](https://docs.docker.com/desktop/setup/install/windows-install/)

只共享任务必要的项目目录，不把整盘、用户主目录、凭据目录或浏览器 Profile 作为默认容器挂载。只读评审优先使用只读挂载；需运行测试时使用受控副本及明确的可写范围。容器或 VM 内运行，不等于宿主项目文件已经隔离。

## 3. Windows 候选只读检查

在用户已授权的目标 Windows 主机按需运行；不要把下列命令当作已执行的结果。只保存所需字段，检查输出后再分享。

```powershell
# 操作系统与内存；不收集序列号、账号或凭据。
Get-CimInstance Win32_OperatingSystem |
    Select-Object Caption, Version, OSArchitecture, TotalVisibleMemorySize, FreePhysicalMemory
Get-CimInstance Win32_ComputerSystem |
    Select-Object AutomaticManagedPagefile, TotalPhysicalMemory

# 卷容量，不输出用户目录内容。
Get-Volume |
    Select-Object DriveLetter, FileSystem, Size, SizeRemaining

# 仅在本任务确实使用 GPU 时读取。
Get-CimInstance Win32_VideoController |
    Select-Object Name, DriverVersion
```

WSL、Docker、Git 或编码工具只有项目确实需要时再查版本，例如 `wsl --version`、`docker --version`、`git --version`、`claude --version`。未安装不自动触发安装，版本检查失败如实记录。

## 4. macOS 候选只读检查

在实际 macOS 主机按需运行；这些命令不能提供 Windows 目标验收证据。

```sh
sw_vers
uname -m
sysctl -n hw.memsize
df -h .
```

内存紧张时，再查看活动监视器的内存压力或与本次构建相关的进程记录。不要为了收集环境信息导出全量系统配置、浏览器资料或密钥链。

## 5. 需要独立变更说明的操作

分页文件、Docker 数据迁移、驱动、系统服务、Hyper-V/WSL 功能、排除端口、路由器、防火墙、DNS、TUN、证书存储、系统代理、时区语言和账号设置等跨项目或主机级变更，不从提示词直接执行。先给出实际故障证据、所选改动、受影响项目、恢复步骤和验证方法，并取得该范围的明确授权。

不把“七个会话可见”理解为“七个重型构建必须同时运行”。可按实测资源安排重型任务；需要重启、停服务或释放其他项目资源时，先确认影响和授权。

## 6. 记录格式

每次记录主机检查的时间、实际主机类型、命令、结果和适用项目。缺少信息用 `UNKNOWN`；尚未复现的兼容性断言用 `UNVERIFIED`；缺少目标机用 `BLOCKED`。检查通过只证明该检查范围，不证明构建、集成或发布门禁通过。

外部文档核对日期：2026-12-14。本文未执行任何主机设置变更。
