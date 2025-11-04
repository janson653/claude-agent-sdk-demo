import { query } from '@anthropic-ai/claude-agent-sdk';

/**
 * PC 助手功能演示
 * 展示 Claude Agent SDK 各种内置工具的使用
 */
class PCAssistantDemo {
  constructor() {
    this.demoTasks = [
      {
        name: '📁 文件操作演示',
        prompt: '请帮我创建一个名为 demo.txt 的文件，内容包含当前的日期时间和一句问候语，然后读取并显示文件内容。'
      },
      {
        name: '🔍 内容搜索演示',
        prompt: '请在当前目录中搜索包含 "import" 关键词的所有 JavaScript 文件，并显示匹配的行号和内容。'
      },
      {
        name: '🖥️ 系统命令演示',
        prompt: '请执行以下系统命令并显示结果：1) 显示当前工作目录 2) 列出当前目录的文件 3) 显示系统时间'
      },
      {
        name: '🌐 网络搜索演示',
        prompt: '请帮我搜索 "Claude Agent SDK 使用指南" 相关的最新信息，并总结主要功能特点。'
      },
      {
        name: '📋 任务管理演示',
        prompt: '请创建一个学习计划待办事项列表，包含学习 PC 助手开发的 5 个步骤，并设置合理的优先级。'
      }
    ];
  }

  /**
   * 运行所有演示
   */
  async runAllDemos() {
    console.log('🎬 PC 助手功能演示开始\n');

    for (let i = 0; i < this.demoTasks.length; i++) {
      const task = this.demoTasks[i];
      console.log(`\n${'='.repeat(60)}`);
      console.log(`演示 ${i + 1}/${this.demoTasks.length}: ${task.name}`);
      console.log(`${'='.repeat(60)}\n`);

      await this.runDemo(task);

      // 演示间隔
      if (i < this.demoTasks.length - 1) {
        console.log('\n⏳ 3秒后继续下一个演示...\n');
        await this.sleep(3000);
      }
    }

    console.log('\n🎉 所有演示完成！');
  }

  /**
   * 运行单个演示
   */
  async runDemo(task) {
    console.log(`📝 任务描述: ${task.prompt}\n`);
    console.log('🔄 执行中...\n');

    try {
      const startTime = Date.now();

      const response = await query({
        prompt: task.prompt,
        options: {
          systemPrompt: {
            type: 'preset',
            preset: 'claude_code'
          }
        }
      });

      const endTime = Date.now();
      const duration = endTime - startTime;

      console.log('✅ 执行结果：');
      await this.displayResponse(response);

      console.log(`\n⏱️ 执行耗时: ${duration}ms`);

    } catch (error) {
      console.error('❌ 演示执行失败:', error.message);
    }
  }

  /**
   * 显示响应内容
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

    console.log('\n');
  }

  /**
   * 睡眠函数
   */
  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * 交互式演示选择
   */
  async interactiveDemo() {
    console.log('🎯 选择要演示的功能：\n');

    this.demoTasks.forEach((task, index) => {
      console.log(`${index + 1}. ${task.name}`);
    });
    console.log('0. 运行所有演示');

    const readline = await import('readline');
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });

    const choice = await new Promise(resolve => {
      rl.question('\n请输入选择 (0-5): ', (input) => {
        resolve(parseInt(input.trim()));
      });
    });

    rl.close();

    if (choice === 0) {
      await this.runAllDemos();
    } else if (choice >= 1 && choice <= this.demoTasks.length) {
      const task = this.demoTasks[choice - 1];
      console.log(`\n🎬 开始演示: ${task.name}\n`);
      await this.runDemo(task);
    } else {
      console.log('❌ 无效选择');
    }
  }
}

/**
 * 主程序
 */
async function main() {
  const demo = new PCAssistantDemo();

  // 检查命令行参数
  const args = process.argv.slice(2);

  if (args.includes('--interactive') || args.includes('-i')) {
    // 交互式模式
    await demo.interactiveDemo();
  } else if (args.includes('--help') || args.includes('-h')) {
    // 显示帮助
    console.log(`
PC 助手功能演示程序

用法:
  node pc-assistant-demo.js [选项]

选项:
  -i, --interactive  交互式选择演示
  -a, --all         运行所有演示 (默认)
  -h, --help        显示此帮助信息

示例:
  node pc-assistant-demo.js --interactive
  node pc-assistant-demo.js --all
    `);
  } else {
    // 默认运行所有演示
    await demo.runAllDemos();
  }
}

// 运行主程序
if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch(console.error);
}

export { PCAssistantDemo };