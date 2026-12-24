# 内容来源与适配

通用技能、短想法和文章主要来自 Lidessen 自有 Rossovia 工程，原始来源版本为
`0ce3ef5c8c99893d64c3cd94df5fc4eac822c9de`。以下源路径均相对于其所属仓库。

## 通用方法与环境材料

`meow-design` 更名为 `interface-design`，职责是界面的视觉层级、比例、排版和交互打磨，
不承担软件架构评审。名称、Frontmatter 和活动引用随之调整，Meowland 专属上下文留在项目。

`visual-language` 将界面打磨中的场景推导、状态复验与主题边界整理为独立方法，
适用于普通产品及 Meowland 一类组件库。项目的组件契约、主题参数与预览实现由项目维护；
Apple、Microsoft 与 Linear 原文及其适用条件（及 Geist / Stripe / Radix / Material / Carbon 待研究方向）见[参考研究](skills/visual-language/references/reference-research.md)；场景验证见[场景推演与验证](skills/visual-language/references/scenarios-and-validation.md)。

原独立技能 `frosted-ui` 已合并为 `visual-language` 下按需加载的方言，不再保留独立
`SKILL.md` 入口；其理念、App A / Web B、白瓷/夜航参数规范、四张 JPG 样板、状态图与
演示视频完整迁至 [`skills/visual-language/references/dialects/frosted-ui/`](skills/visual-language/references/dialects/frosted-ui/README.md)。
方言架构与新增约定见 [`references/dialects/README.md`](skills/visual-language/references/dialects/README.md)。

测试、依赖维护和现场评估材料来自 Rossovia 固定提交
`5150fe39aa8968fbc2c7efdbeb7a8fda0d629a9a`：

| 材料 | 原始位置与适配 |
| --- | --- |
| `risk-driven-testing` | 来自 `skills/risk-driven-testing/`；`.agents/skills/test-cycle/SKILL.md` 的复测与中断续接方法归入按需参考，去掉固定记录目录和产品方法依赖。 |
| `dependency-upgrade` | 来自 `.agents/skills/dependency-upgrade/SKILL.md`；保留版本、模块关系和升级验证方法，目标项目的版本策略优先，不沿用固定路径或历史工具版本保证。 |
| `agent-guidance` 现场评估参考 | 来自 `.agents/skills/agent-eval/references/field-trial.md`；保留答案隔离、真实入口及程序状态与业务评价分离，产品链路、运行标识和认知研究历史留在 Rossovia。 |
| Bun/Docker 材料 | `docker-bun` 目录来自 `.agents/skills/docker-bun/`；项目路径和镜像改为调用参数，去除固定工作目录与历史镜像约定，源项目的运行观察不作跨项目保证。 |

技能自身资源使用相对路径，可选的跨技能引用使用公共仓库链接，便于按需单独使用。
来源文献与第三方引用保留在各文件中。

## 理论

下列历史原文来自 `lidessen/rossovia-old` 的 `cursor/incubate-theory-068c` 分支，
固定提交为 `e205d09f036a134864d336978ced0a7ec9c10f91`，正文保留原始字节及当时的候选与未知：

| 文件 | 固定来源 |
| --- | --- |
| `theory/theory.md` | [旧仓原文](https://github.com/lidessen/rossovia-old/blob/e205d09f036a134864d336978ced0a7ec9c10f91/theory/theory.md) |
| `theory/thoughts/information.md` | [旧仓原文](https://github.com/lidessen/rossovia-old/blob/e205d09f036a134864d336978ced0a7ec9c10f91/theory/thoughts/information.md) |
| `theory/skills.md` | [旧仓原文](https://github.com/lidessen/rossovia-old/blob/e205d09f036a134864d336978ced0a7ec9c10f91/theory/skills.md) |

两篇方法摘编取自上述 Rossovia 原始来源版本的技能形成资料：

| 摘编 | 来源材料 |
| --- | --- |
| `theory/skill-development.md` | `docs/tooling/skill-quality-evaluation-design.md` |
| `theory/architecture-and-defrag.md` | `docs/tooling/structuring-skill-design.md`、`docs/tooling/divide-and-conquer-skill-design.md`、`docs/tooling/defrag-skill-design.md`、`docs/tooling/design-steward-skill-design.md` |

摘编保留通用方法、来源与证据限制；相关完整形成记录和未摘编的 `doc-writing`、技能质量评估与孵化实验已归档到[项目材料归档](theory/archive/README.md)，其余内部试验记录仍归源仓库；内部试验不改称公开验证。
历史原文、摘编与未随迁归档的关系见[理论入口](theory/README.md)。

## 博客写作技能

四个博客写作技能来自 Rossovia 固定提交 `7c15c6e4e5b1531a667bf2d89627756a325f628e` 的 `.agents/skills/`：

| 本仓库技能 | 原始位置与适配 |
| --- | --- |
| `capture` | 来自 `.agents/skills/capture/SKILL.md`；去掉独立 checkout、`LIDESSEN_SKILLS_ROOT` 和 `<skills-root>`，改为本仓库 `notes/`。 |
| `draft` | 来自 `.agents/skills/draft/`；保留编号路由、轻量整理和两个 references，路径改为本仓库 `blog/`。 |
| `post-review` | 来自 `.agents/skills/post-review/SKILL.md`；风格样本改为本仓库 `notes/`，保留草稿 `_` 前缀规则。 |
| `post-visual` | 来自 `.agents/skills/post-visual/`；保留视觉任务、复核和资产命名方法，资产 URL 改为本仓库构建的 `/assets/posts/<post-slug>/`；作者自有的 13 张参考图随技能保留。 |

这四个技能服务本仓库的 `notes/` 和 `blog/`，不进入开发主链；`doc-writing` 仍负责项目文档，二者边界不变。
`doc-writing` 的完整形成记录已归档到 `theory/archive/rossovia/doc-writing-skill-design.md`，本仓库只保留技能和可执行参考。

## 项目材料归档

Rossovia 中仍有价值、但不适合直接成为本仓库技能的方法、角色材料和技能形成记录，已按原项目结构归档到 [`theory/archive/rossovia/`](theory/archive/README.md)，来源版本为固定提交 `7c15c6e4e5b1531a667bf2d89627756a325f628e`。归档保留原文、项目引用和当时的证据边界，不是本仓库的当前方法，也不表示已采纳；本机绝对路径和临时目录已隐去。计划、现场记录、UI 实验资产和研究工程仍留源仓库。

## 写作与项目边界

短想法和文章保留 Frontmatter、作者语气、草稿身份和原有引用，去除私人捕获、审校注释与
私有配套设计引用；关联插画保留原始内容。文章的 `_` 前缀保持草稿含义。

项目特有的 AGENTS 引导、角色制度、JSX、运行、发布和内部工作流规则仍归各项目，
公开方法不携带本机路径、账号状态或私有实现案例。文章、短想法与素材仍写在 `blog/`
和 `notes/`；静态站点由仓库根目录的 meowpress 构建，不以内容迁移代替发布。Rossovia
的 `apps/blog` 是更早的消费者，不在本仓库维护。
