---
name: claude-init-helper
description: 通过多轮对话引导，为当前项目生成高质量的 CLAUDE.md。自动查看项目目录结构，逐步收集项目信息，生成符合官方规范的 CLAUDE.md。如果内容超过 200 行，自动拆分到 .claude/rules/ 并使用 @import 语法。当用户说"帮我写 CLAUDE.md""生成 CLAUDE.md""搭建项目指令""初始化 Claude 项目""init Claude"时触发。
---

# claude-init-helper — 多轮对话引导式生成 CLAUDE.md

## 工作流程

按以下步骤依次执行，每一步都需要与用户确认后再进入下一步。

### 第一步：项目探索

1. 读取当前项目的目录结构（最多 3 层深度）
2. 识别技术栈（查看 package.json / pyproject.toml / Cargo.toml / go.mod 等）
3. 识别已有配置（.eslintrc / prettier / tsconfig 等）
4. 检查是否已存在 CLAUDE.md、.claude/rules/、AGENTS.md、.cursorrules
5. 向用户汇报发现的信息，格式如下：

```
📁 项目探索结果：
- 技术栈：[识别到的技术栈]
- 项目类型：[Web 应用 / CLI 工具 / 库 / 其他]
- 已有配置：[列出已有的 lint/format/test 配置]
- 已有指令文件：[CLAUDE.md / AGENTS.md / .cursorrules / 无]
```

### 第二步：信息收集（多轮对话）

依次向用户提问以下问题，每次只问一个，等用户回答后再问下一个。如果用户说"跳过"则使用合理默认值。

1. **项目定位**：这个项目是做什么的？一句话描述。
2. **角色设定**：你希望 Claude 在这个项目中扮演什么角色？（如：资深前端工程师 / 全栈开发者 / 产品助手。默认：根据技术栈推断）
3. **工作流程**：你希望 Claude 在修改代码前后遵循什么流程？（如：改之前先说计划 / 改完跑 lint / 每次只改一个文件。默认：改前说明 + 改后自检）
4. **命名规范**：项目有特殊的命名规范吗？（如：组件用 PascalCase / API 用 kebab-case。默认：从已有代码推断）
5. **禁区**：有什么是绝对不能碰/不能做的？（如：不要改 config/ / 不要引入新依赖 / 不要用 jQuery。默认：无）
6. **补充信息**：还有什么想告诉 Claude 的？（如：特殊的部署流程 / 团队约定 / 技术选型原因。默认：无）

### 第三步：生成 CLAUDE.md

根据探索结果和用户回答，生成 CLAUDE.md，结构如下：

```markdown
# [项目名称]

## 项目定位
[一句话描述]

## 角色设定
[角色描述]

## 技术栈
- [从探索结果 + 用户补充整理]

## 常用命令
- 开发：[从 package.json scripts 等提取]
- 构建：[同上]
- 检查：[同上]
- 测试：[同上]

## 架构约定
[目录结构说明 + 命名规范]

## 工作流程
[用户指定的流程]

## 技术决策
[用户补充的选型原因等]

## 禁区
IMPORTANT: [用户指定的禁区]
```

### 第四步：行数检查与拆分

生成后检查总行数：

**如果 ≤ 200 行**：直接写入 ./CLAUDE.md，完成。

**如果 > 200 行**：执行拆分策略：
1. 核心内容（项目定位 + 角色 + 技术栈 + 常用命令 + 禁区）保留在 ./CLAUDE.md
2. 架构约定 → 拆到 .claude/rules/architecture.md
3. 工作流程 → 拆到 .claude/rules/workflow.md
4. 技术决策 → 拆到 .claude/rules/tech-decisions.md
5. 在 CLAUDE.md 中使用 @import 引用：

```markdown
# [项目名称]

@.claude/rules/architecture.md
@.claude/rules/workflow.md
@.claude/rules/tech-decisions.md

## 项目定位
...（核心内容）
```

如果某些规则只对特定目录有意义，使用 paths frontmatter：

```markdown
---
paths:
  - "src/api/**"
---
# API 相关约定
...
```

### 第五步：确认与写入

1. 将生成的内容展示给用户预览
2. 询问是否需要修改
3. 用户确认后写入文件
4. 展示最终的文件结构

## 注意事项

- CLAUDE.md 文件名必须大写，不可改（大小写敏感）
- 只写 Claude 无法从代码推断出来的信息
- 不要写代码风格细节（让 linter 处理）
- 用祈使句，具体可验证
- 关键禁区加 IMPORTANT 标记（最多 2 条）
- 目标：让一个新加入项目的 AI "第一次就能按规矩干活"
