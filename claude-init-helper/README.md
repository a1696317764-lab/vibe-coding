# claude-init-helper

一个 Claude Code Skill —— 通过多轮对话引导，为你的项目自动生成高质量的 CLAUDE.md，相当于一个"Claude 项目初始化助手"。

> 改编自 [KAOPU-XiaoPu/claude-md-builder-skill](https://github.com/KAOPU-XiaoPu/claude-md-builder-skill)，MIT License。

## 功能

- 自动扫描项目目录结构和技术栈
- 通过 6 个问题逐步收集项目信息
- 生成符合 Anthropic 官方规范的 CLAUDE.md
- 超过 200 行自动拆分到 `.claude/rules/` 并使用 `@import` 语法
- 支持角色设定、工作流程、禁区等自定义内容

## 安装

将 `claude-init-helper` 文件夹复制到你的 Claude Code skills 目录：

```bash
# 克隆本仓库
git clone https://github.com/<你的用户名>/claude-init-helper.git
cd claude-init-helper

# 项目级安装（只在当前项目生效）
mkdir -p .claude/skills/
cp -r claude-init-helper .claude/skills/

# 或用户级安装（所有项目通用，推荐）
mkdir -p ~/.claude/skills/
cp -r claude-init-helper ~/.claude/skills/
```

安装后**重启 Claude Code** 让 skill 加载生效。

## 使用

在 Claude Code 中直接说：

```
帮我生成这个项目的 CLAUDE.md
```

Claude 会自动触发这个 Skill，开始多轮对话引导。

### 触发关键词

- "帮我写 CLAUDE.md"
- "生成 CLAUDE.md"
- "搭建项目指令"
- "初始化 Claude 项目" / "init Claude"
- 其他语义近似的表达

## Skill 结构

```
claude-init-helper/
└── SKILL.md    # 主指令文件
```

## 工作流程

1. **项目探索**：自动读取目录结构、识别技术栈和已有配置
2. **信息收集**：逐步问你 6 个问题（项目定位、角色、流程、规范、禁区、补充）
3. **生成 CLAUDE.md**：按官方推荐结构生成
4. **智能拆分**：超 200 行自动拆分到 `.claude/rules/` + `@import`
5. **确认写入**：预览后确认才写入文件

## 许可证

MIT License
