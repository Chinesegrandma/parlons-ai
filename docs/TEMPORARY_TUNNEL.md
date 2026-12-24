# 手机访问：本地运行 + 临时 HTTPS 隧道

无需 Render、托管账号或 GitHub 授权。程序运行在执行命令的电脑上，
SQLite 历史记录也保存在该电脑的 `backend/parlons.sqlite3`，请自行备份。
临时隧道不是正式托管：电脑关机、睡眠、断网或关闭终端都会中断访问；
Cloudflare 的免费 Quick Tunnel 没有可用性保证。

## 安装与启动

先安装 Python 3.11+、Node.js 22/24 LTS，以及 Cloudflare 官方的 `cloudflared`：
<https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/downloads/>

- macOS（已安装 Homebrew）：`brew install cloudflared`
- Windows（支持 winget）：`winget install --id Cloudflare.cloudflared`
- Linux：按官方说明安装适合系统架构的软件包。

安装后重新打开终端，确认 `cloudflared --version`，进入仓库目录。
先检查模拟流程（固定回复与提示音，不会调用两家 API）：

```bash
python scripts/run_local.py --tunnel
```

macOS/Linux 若 `python` 不存在，改用 `python3`。首次启动会安装项目依赖并构建网页。
准备真实测试时，用下面命令重新启动：

```bash
python scripts/run_local.py --tunnel --real
```

真实模式会隐藏输入缺少的 API 密钥，不保存到磁盘；已有后端 `.env` 或环境变量也可使用。
在 Codex 云环境添加的密钥不会自动出现在你的电脑上。
真实调用仅在主动发送文字、提交转写、请求朗读时发生；自动朗读同样消耗额度。

终端输出本次 `Invitation code`（邀请码）和 Cloudflare 分配的
`https://....trycloudflare.com` 地址。在手机浏览器打开这个 HTTPS 地址，第一次用邀请码创建账号，
以后用自己的用户名和密码登录，并允许麦克风权限。使用首页，不是 `/demo`。默认网页内部端口 3000、受保护入口 8000，
两个都只监听本机；隧道只指向入口 8000。可用 `--port` 和 `--api-port` 更改。
不要手动给内部 Next.js 端口另开隧道。

如果已有 `~/.cloudflared/config.yaml`，Quick Tunnel 可能无法运行；
按官方 Quick Tunnel 说明处理已有配置，不要删除正式隧道配置：
<https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/do-more-with-tunnels/trycloudflare/>

## 保护与测试

每次启动默认生成随机邀请码和会话签名密钥，旧登录会话失效；账号和数据保留在数据库中。
也可提前设置 `SITE_PASSWORD` 固定邀请码（至少 12 字符）；不要使用 API 密钥作为邀请码。
登录 Cookie 有效 30 天，启用 Secure、HttpOnly、SameSite=Strict。
另有一个只含账号编号的 Cookie，用来隔离同一浏览器里不同账号的笔记，它不是登录凭证。
有人忘记密码时，站长运行 `backend/.venv/bin/python scripts/manage_users.py reset 用户名`。
每次启动网址都会变，存在手机里的离线小抄属于旧网址；笔记已同步到账号，重新登录即可看到。
所有网页、静态资源和 API 都需要登录，仅登录页及最小存活探针例外。
同一用户名每分钟最多 10 次登录尝试。所有付费请求（对话、转写、朗读、翻译、改写、求助、准备、复盘、总结）
默认每人每分钟 20 次、每天 150 次，全站每分钟 60 次、每天 600 次，可通过 `USER_CALLS_PER_MINUTE`、
`USER_CALLS_PER_DAY`、`MAX_CALLS_PER_MINUTE`、`MAX_CALLS_PER_DAY` 调整。SQLite 原子计数跨进程共享，
在数据库保留时重启仍保留计数；删除数据库也会清除计数。
计数包括失败请求，是请求次数限制，不是精确费用或 token 上限。
请同时在提供商后台设置可用的预算控制及告警；部分预算告警不是硬性停用额度。

建议手机测试：创建账号 → 选场景看准备 → 开始演练 → 录一句法语 → 检查/编辑转写 → 发送 →
查看纠错和回复 → 听自动朗读 → 0.8 倍播放 → 刷新检查历史 → 退出登录。
iPhone Safari 可能拦截自动播放；出现播放按钮时手动点击即可。
模拟测试无法验证真实法语识别、口音或纠错质量。

完成后按 **Ctrl+C**，启动器会关闭隧道及两个服务；确认旧地址不能再访问。
无需每次测试都轮换提供商密钥；若密钥泄露、误发到聊天或提交进 Git，则立即撤销并重新生成。
邀请码只发给你信任的人，不要使用敏感个人内容进行测试。

## 当前边界

这是给小范围受邀用户的试用入口，不是公开的生产系统。Cloudflare 会转发流量，文本/录音会按功能
发送给 OpenAI/ElevenLabs，仍需考虑各方数据保留政策。浏览器录音不会由应用长期保存。
账号之间的数据已隔离，但站长能读到数据库里的对话文字，请提前告诉使用者。
正式公开前仍需自助密码恢复、审计、备份和完整隐私政策。
当前网关缓冲响应，未实现流式 LLM 或实时语音通话。

## 发送或转写返回 502

502 表示应用捕获了调用服务时的失败，不等于隧道故障或确定密钥错误。
新版网页及终端会给出经过过滤的分类，例如 `authentication HTTP 401`、
`quota_or_rate_limit HTTP 429`、`connection`、`timeout`、`invalid_response`。
终端中的 `provider_failure` 行只记录固定服务名、操作名、分类和上游状态码，
不会打印原始响应正文、异常文本、请求头、密钥或录音/对话内容。
先根据分类检查对应服务；不要仅凭本地 502 判断需要充值。


## 声音不再在终端逐个配置

启动时只在缺少 API 密钥时提示输入密钥，不再询问 Voice ID。
未设置默认声音时沿用项目之前选定的声音；已有环境变量或后端 `.env` 设置会保留。
在网页“设置 → 声音”里切换。除兼容的 WARM/CLEAR 配置外，管理员可用一个
`ELEVENLABS_VOICES_JSON` JSON 对象批量添加最多 64 个自定义声音：

```dotenv
ELEVENLABS_VOICES_JSON={"claire":{"name":"Claire","voice_id":"your_claire_id"},"julien":{"name":"Julien","voice_id":"your_julien_id"}}
```

修改服务端配置后重启应用。网页只发送声音别名，后端校验声音白名单；
这不会自动请求 ElevenLabs 账号中的全部声音，也不会在启动时调用 TTS 验证。
配置的声音是否有使用权限、额度和合适口音仍以实际测试为准。
