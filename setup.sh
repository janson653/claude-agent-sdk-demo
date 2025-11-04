#!/bin/bash

# Claude Agent SDK Demo 安装脚本
echo "🚀 Claude Agent SDK Demo 安装程序"
echo "================================"

# 检查 Node.js 版本
echo "📋 检查系统环境..."
if ! command -v node &> /dev/null; then
    echo "❌ 错误: 未找到 Node.js，请先安装 Node.js 18+ 版本"
    echo "💡 下载地址: https://nodejs.org/"
    exit 1
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ 错误: Node.js 版本过低 (当前: $(node -v)，需要: 18+)"
    exit 1
fi

echo "✅ Node.js 版本检查通过: $(node -v)"

# 安装依赖
echo "📦 安装项目依赖..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ 依赖安装成功"
else
    echo "❌ 依赖安装失败"
    exit 1
fi

# 创建可执行文件
echo "🔗 创建命令行快捷方式..."
chmod +x pc-assistant-enhanced.js
chmod +x pc-assistant-demo.js

# 检查是否有全局安装权限
if [ -w "/usr/local/bin" ]; then
    echo "🔧 安装全局命令..."
    ln -sf "$(pwd)/pc-assistant-enhanced.js" /usr/local/bin/claude-agent-demo
    ln -sf "$(pwd)/pc-assistant-demo.js" /usr/local/bin/claude-sdk-demo
    echo "✅ 全局命令安装成功"
    echo "💡 现在可以使用 'claude-agent-demo' 命令启动助手"
else
    echo "⚠️  无全局安装权限，可以使用以下方式运行："
    echo "   npm start          # 启动增强版助手"
    echo "   npm run demo       # 运行功能演示"
    echo "   node pc-assistant-enhanced.js  # 直接运行"
fi

echo ""
echo "🎉 Claude Agent SDK Demo 安装完成！"
echo "=============================="
echo ""
echo "📖 使用方法："
echo "   npm start              # 启动增强版助手"
echo "   npm run demo           # 运行功能演示"
echo "   npm run demo-interactive  # 交互式演示"
echo ""
echo "📚 文档："
echo "   cat README-Claude-Agent-SDK-Demo.md  # 查看使用说明"
echo ""
echo "🚀 立即体验："
echo "   npm start"
echo ""