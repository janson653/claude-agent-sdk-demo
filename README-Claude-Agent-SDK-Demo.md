# 🤖 Claude Agent SDK Demo

基于 Claude Agent SDK 构建的智能 PC 助手演示项目，展示如何充分利用 SDK 内置工具提供强大的文件操作、系统管理和智能对话功能。

## 🚀 快速开始

### 安装依赖
```bash
npm install
```

### 运行基础版助手
```bash
node pc-assistant.js
```

### 运行增强版助手
```bash
node pc-assistant-enhanced.js
```

### 运行功能演示
```bash
# 运行所有演示
node pc-assistant-demo.js

# 交互式选择演示
node pc-assistant-demo.js --interactive
```

## 🎯 主要功能

### 📁 文件操作
- **读取文件**: `read <文件路径>`
- **编辑文件**: `edit <文件路径>`
- **创建文件**: `create <文件路径>`
- **搜索内容**: `search <关键词>`
- **查找文件**: `find <文件模式>`

### 🔧 系统命令
- **快速命令**: `ls`, `pwd`, `whoami`, `df`, `free`, `ps`, `date`
- **自定义命令**: 直接描述需要执行的系统操作
- **进程管理**: 后台任务执行和管理

### 🌐 网络工具
- **网络搜索**: 直接询问任何问题
- **网页获取**: 获取指定网页内容
- **信息整合**: 智能分析和总结网络信息

### 📋 任务管理
- **待办事项**: 创建和管理任务列表
- **项目规划**: 智能分解复杂任务
- **进度跟踪**: 实时更新任务状态

## 🛠️ 技术架构

### Claude Agent SDK 内置工具
```mermaid
graph TB
    A[PC 助手] --> B[文件操作工具]
    A --> C[系统命令工具]
    A --> D[网络工具]
    A --> E[任务管理工具]

    B --> B1[FileRead]
    B --> B2[FileWrite]
    B --> B3[FileEdit]
    B --> B4[Glob]
    B --> B5[Grep]

    C --> C1[Bash]
    C --> C2[BashOutput]
    C --> C3[KillShell]

    D --> D1[WebSearch]
    D --> D2[WebFetch]

    E --> E1[TodoWrite]
    E --> E2[Agent]
```

### 核心特性
- ✅ **原生工具集成**: 完全基于 Claude Agent SDK 内置工具
- ✅ **智能对话**: 自然语言理解和响应
- ✅ **安全设计**: 重要操作前确认机制
- ✅ **扩展性强**: 支持自定义功能和插件
- ✅ **用户友好**: 直观的命令行界面

## 📖 使用示例

### 文件操作示例
```bash
💬 PC助手> read package.json
# 读取并显示 package.json 内容

💬 PC助手> create hello.js
# 创建新的 JavaScript 文件

💬 PC助手> search "import"
# 搜索包含 import 的文件
```

### 系统管理示例
```bash
💬 PC助手> ls
# 列出当前目录文件

💬 PC助手> 帮我检查系统状态
# 智能检查并报告系统状态

💬 PC助手> 清理临时文件
# 智能清理系统临时文件
```

### 智能助手示例
```bash
💬 PC助手> 帮我创建一个待办事项列表
# 创建个人任务管理列表

💬 PC助手> 分析这个项目的代码结构
# 智能分析当前项目

💬 PC助手> 搜索最新的技术资讯
# 获取最新技术动态
```

## 🔧 配置选项

配置文件: `pc-assistant-config.json`

```json
{
  "assistant": {
    "name": "PC 智能助手",
    "version": "2.0.0"
  },
  "features": {
    "file_operations": { "enabled": true },
    "system_commands": { "enabled": true },
    "network_tools": { "enabled": true },
    "task_management": { "enabled": true }
  },
  "safety": {
    "confirm_destructive_operations": true,
    "backup_before_edit": true
  }
}
```

## 🎨 界面预览

```
╔══════════════════════════════════════════╗
║     🖥️ 增强版 PC 智能助手 v2.0          ║
║      全面集成 Claude Agent SDK           ║
╚══════════════════════════════════════════╝

🎯 快捷命令：
• 直接输入: ls, pwd, whoami, df, free, ps, date
• 文件操作: read <文件>, edit <文件>, create <文件>
• 搜索功能: search <关键词>, find <模式>
• 智能对话: 直接描述你的需求

💬 PC助手>
```

## 🛡️ 安全特性

- **操作确认**: 重要操作前需要用户确认
- **备份机制**: 编辑文件前自动创建备份
- **权限控制**: 限制危险系统命令的执行
- **路径验证**: 确保文件操作的安全性

## 📝 开发说明

### 文件结构
```
claude-agent-sdk-demo/
├── pc-assistant-enhanced.js     # 增强版助手（主应用）
├── pc-assistant-demo.js         # 功能演示
├── pc-assistant-config.json     # 配置文件
├── setup.sh                     # 安装脚本
├── package.json                 # 项目配置
├── README-Claude-Agent-SDK-Demo.md  # 说明文档
├── CLAUDE.md                    # Claude Code 指导文档
└── package-lock.json            # 依赖版本锁定
```

### 扩展开发
1. 继承 `EnhancedPCAssistant` 类
2. 添加自定义命令处理逻辑
3. 集成新的工具或功能
4. 更新配置文件添加新特性

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request 来改进 Claude Agent SDK Demo！

### 开发环境要求
- Node.js 18+
- @anthropic-ai/claude-agent-sdk
- 有效的 Claude API 密钥

## 📄 许可证

MIT License

## 🙏 致谢

- 感谢 Anthropic 提供强大的 Claude Agent SDK
- 感谢开源社区的支持和贡献

---

🚀 **立即体验 Claude Agent SDK 的强大功能和智能 PC 助手的演示！**