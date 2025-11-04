# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

这是 **ClaudeAgentSDKDemo** - 一个基于 Claude Agent SDK 的演示项目，展示如何构建智能 PC 助手。项目提供文件操作、系统管理、网络工具和任务管理功能，包含基础版和增强版两个版本，以及完整的功能演示。

## 常用命令

### 安装和设置
```bash
npm install                # 安装项目依赖
./setup.sh                 # 运行安装脚本（检查环境并设置）
```

### 运行应用
```bash
npm start                  # 启动增强版 Claude Agent Demo
npm run basic              # 运行基础版助手
npm run demo               # 运行功能演示
npm run demo-interactive   # 交互式选择演示
```

### 测试
```bash
npm test                   # 运行功能演示测试
```

### 开发
```bash
node pc-assistant-enhanced.js     # 直接运行增强版 Claude Agent Demo
node pc-assistant-demo.js         # 直接运行功能演示
```

## 项目架构

### 核心组件
- **pc-assistant-enhanced.js**: 增强版 PC 助手，集成完整工具集和 SDK 功能
- **pc-assistant-demo.js**: 功能演示脚本，展示所有可用功能
- **pc-assistant-config.json**: 配置文件，定义助手特性和安全设置

### 技术栈
- **Node.js 18+**: 运行时环境
- **@anthropic-ai/claude-agent-sdk**: 核心 SDK，提供内置工具
- **ES6 Modules**: 使用 ES6 模块系统
- **Readline**: 命令行交互界面

### Claude Agent SDK 工具集成
项目充分利用 SDK 内置工具：
- **文件操作**: FileRead, FileWrite, FileEdit, Glob, Grep
- **系统命令**: Bash, BashOutput, KillShell
- **网络功能**: WebSearch, WebFetch
- **任务管理**: TodoWrite, Agent
- **高级功能**: NotebookEdit, Task

## 开发指导

### 代码结构
- 采用面向对象设计，`EnhancedPCAssistant` 类封装所有功能
- 支持快捷命令和自然语言处理
- 模块化设计，易于扩展和维护

### 安全特性
- 重要操作前确认机制
- 文件编辑前自动备份
- 危险命令执行限制
- 路径验证确保安全性

### 配置管理
通过 `pc-assistant-config.json` 管理功能开关和安全设置，支持：
- 功能模块启用/禁用
- 安全级别配置
- 用户界面定制

## 测试策略

- **基础测试**: 验证 SDK 连接和基本功能
- **快速测试**: 检查核心功能是否正常
- **演示测试**: 展示所有可用功能
- **交互测试**: 用户友好的功能演示

## API 密钥配置

设置环境变量：
```bash
export ANTHROPIC_API_KEY="your-api-key-here"
```

## 故障排除

- 确保 Node.js 版本 >= 18
- 检查网络连接和 API 密钥
- 验证依赖包是否正确安装
- 查看错误日志获取详细信息