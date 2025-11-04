import { query } from '@anthropic-ai/claude-agent-sdk';
import { createInterface } from 'readline';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { existsSync, statSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * 增强版 PC 助手 Agent
 * 更好地集成 Claude Agent SDK 内置工具
 */
class EnhancedPCAssistant {
  constructor() {
    this.isRunning = false;
    this.rl = createInterface({
      input: process.stdin,
      output: process.stdout
    });

    // 快捷命令映射
    this.quickCommands = {
      'ls': 'list files in current directory',
      'pwd': 'show current working directory',
      'whoami': 'show current user',
      'df': 'show disk usage',
      'free': 'show memory usage',
      'ps': 'show running processes',
      'date': 'show current date and time',
      'help': 'show available commands',
      'clear': 'clear screen'
    };

    // 文件操作快捷方式
    this.fileCommands = {
      'read': 'read file content',
      'edit': 'edit file',
      'create': 'create new file',
      'search': 'search in files',
      'find': 'find files'
    };
  }

  /**
   * 启动增强版 PC 助手
   */
  async start() {
    console.log('🚀 增强版 PC 助手启动中...');
    console.log('🤖 基于 Claude Agent SDK 内置工具');

    this.isRunning = true;
    this.showWelcome();

    // 主循环
    while (this.isRunning) {
      try {
        const input = await this.getUserInput();
        await this.processInput(input);
      } catch (error) {
        console.error('❌ 处理输入时出错:', error.message);
      }
    }

    this.rl.close();
    console.log('👋 增强版 PC 助手已关闭');
  }

  /**
   * 显示欢迎信息
   */
  showWelcome() {
    console.log(`
╔══════════════════════════════════════════╗
║     🖥️ 增强版 PC 智能助手 v2.0          ║
║      全面集成 Claude Agent SDK           ║
╚══════════════════════════════════════════╝

🎯 快捷命令：
• 直接输入: ls, pwd, whoami, df, free, ps, date
• 文件操作: read <文件>, edit <文件>, create <文件>
• 搜索功能: search <关键词>, find <模式>
• 智能对话: 直接描述你的需求

💡 高级功能：
• 自然语言: "帮我整理桌面文件"
• 系统管理: "检查系统状态并优化"
• 开发助手: "创建一个新的 Node.js 项目"
• 网络工具: "搜索最新技术资讯"

输入 'help' 查看详细帮助，输入 'exit' 退出
    `);
  }

  /**
   * 获取用户输入
   */
  getUserInput() {
    return new Promise((resolve) => {
      this.rl.question('\n💬 PC助手> ', (input) => {
        resolve(input.trim());
      });
    });
  }

  /**
   * 处理用户输入
   */
  async processInput(input) {
    if (!input) return;

    // 处理退出命令
    if (['exit', 'quit'].includes(input.toLowerCase())) {
      this.isRunning = false;
      return;
    }

    // 处理帮助命令
    if (input.toLowerCase() === 'help') {
      this.showDetailedHelp();
      return;
    }

    // 处理清屏命令
    if (input.toLowerCase() === 'clear') {
      console.clear();
      this.showWelcome();
      return;
    }

    // 处理快捷命令
    if (this.quickCommands[input.toLowerCase()]) {
      await this.executeQuickCommand(input);
      return;
    }

    // 处理文件操作命令
    const fileMatch = input.match(/^(read|edit|create|search|find)\s+(.+)$/i);
    if (fileMatch) {
      await this.executeFileCommand(fileMatch[1].toLowerCase(), fileMatch[2]);
      return;
    }

    // 使用 Claude Agent SDK 处理复杂请求
    console.log('🔄 AI 正在处理您的请求...');

    try {
      const response = await query({
        prompt: this.buildEnhancedPrompt(input),
        options: {
          systemPrompt: {
            type: 'preset',
            preset: 'claude_code'
          }
        }
      });

      console.log('🤖 AI 助手回复：');
      await this.displayResponse(response);

    } catch (error) {
      console.error('❌ 处理请求失败:', error.message);
      console.log('💡 提示：请检查网络连接和 API 配置');
    }
  }

  /**
   * 执行快捷命令
   */
  async executeQuickCommand(command) {
    const commandMap = {
      'ls': 'ls -la',
      'pwd': 'pwd',
      'whoami': 'whoami',
      'df': 'df -h',
      'free': 'free -h',
      'ps': 'ps aux | head -20',
      'date': 'date'
    };

    const bashCommand = commandMap[command.toLowerCase()];
    if (!bashCommand) return;

    console.log(`🔧 执行命令: ${bashCommand}`);

    try {
      const response = await query({
        prompt: `请执行这个系统命令并显示结果: ${bashCommand}`,
        options: {
          systemPrompt: {
            type: 'preset',
            preset: 'claude_code'
          }
        }
      });

      await this.displayResponse(response);

    } catch (error) {
      console.error('❌ 命令执行失败:', error.message);
    }
  }

  /**
   * 执行文件操作命令
   */
  async executeFileCommand(action, target) {
    const actionMap = {
      'read': `读取文件内容: ${target}`,
      'edit': `编辑文件: ${target}`,
      'create': `创建新文件: ${target}`,
      'search': `搜索文件内容: ${target}`,
      'find': `查找文件: ${target}`
    };

    const prompt = actionMap[action];
    if (!prompt) return;

    console.log(`📁 ${action}: ${target}`);

    try {
      const response = await query({
        prompt: `${prompt}。请使用相应的文件操作工具完成任务，如果文件不存在请提示用户。`,
        options: {
          systemPrompt: {
            type: 'preset',
            preset: 'claude_code'
          }
        }
      });

      await this.displayResponse(response);

    } catch (error) {
      console.error('❌ 文件操作失败:', error.message);
    }
  }

  /**
   * 构建增强版提示词
   */
  buildEnhancedPrompt(userInput) {
    return `
你是一个专业的 PC 智能助手，基于 Claude Agent SDK 的强大工具集。

🛠️ 可用工具集：
• 文件操作：FileRead, FileWrite, FileEdit, Glob, Grep
• 系统命令：Bash, BashOutput, KillShell
• 网络功能：WebSearch, WebFetch
• 任务管理：TodoWrite, Agent
• 高级功能：NotebookEdit, MCP

📋 用户请求：${userInput}

🎯 执行策略：
1. 分析用户需求，选择最合适的工具
2. 对于文件操作，使用绝对路径确保准确性
3. 对于系统命令，优先考虑安全性
4. 提供清晰的操作结果和后续建议
5. 如需重要操作，先请求用户确认

💡 智能提示：
- 保持回答简洁有效
- 主动提供相关建议
- 解释复杂操作的原理
- 给出最佳实践建议

请用中文回复，并使用合适的 emoji 增强可读性。
    `;
  }

  /**
   * 显示 AI 响应
   */
  async displayResponse(response) {
    let responseText = '';

    for await (const chunk of response) {
      if (chunk.type === 'assistant' && chunk.message && chunk.message.content) {
        const textContent = chunk.message.content.find(item => item.type === 'text');
        if (textContent && textContent.text) {
          process.stdout.write(textContent.text);
          responseText += textContent.text;
        }
      } else if (chunk.type === 'assistant_message' && chunk.content) {
        process.stdout.write(chunk.content);
        responseText += chunk.content;
      }
    }

    console.log('\n✨ 响应完成\n');
  }

  /**
   * 显示详细帮助信息
   */
  showDetailedHelp() {
    console.log(`
📖 详细使用指南

🔧 系统命令：
• ls - 列出当前目录文件
• pwd - 显示当前工作目录
• whoami - 显示当前用户
• df - 显示磁盘使用情况
• free - 显示内存使用情况
• ps - 显示运行中的进程
• date - 显示当前时间

📁 文件操作：
• read <文件路径> - 读取文件内容
• edit <文件路径> - 编辑文件
• create <文件路径> - 创建新文件
• search <关键词> - 搜索文件内容
• find <文件模式> - 查找文件

💬 智能对话示例：
• "帮我创建一个待办事项列表"
• "检查系统性能并给出优化建议"
• "在当前目录创建一个简单的网页"
• "搜索最新的 JavaScript 教程"
• "帮我分析这个项目的代码结构"

🎯 最佳实践：
• 使用绝对路径进行文件操作
• 复杂操作前先备份重要文件
• 描述需求时尽量具体详细
• 可以要求分步骤执行复杂任务

⚙️  高级功能：
• 支持后台任务执行
• 可以管理多个进程
• 集成网络搜索功能
• 支持代码生成和调试

输入任意命令开始使用，或输入 'exit' 退出助手。
    `);
  }
}

/**
 * 主程序入口
 */
async function main() {
  const assistant = new EnhancedPCAssistant();

  // 处理程序退出信号
  process.on('SIGINT', () => {
    console.log('\n👋 正在关闭增强版 PC 助手...');
    assistant.isRunning = false;
    process.exit(0);
  });

  // 启动助手
  try {
    await assistant.start();
  } catch (error) {
    console.error('❌ 增强版 PC 助手启动失败:', error.message);
    process.exit(1);
  }
}

// 如果直接运行此文件，则启动助手
if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}

export { EnhancedPCAssistant };