
// 引入 Mastra 核心入口，负责 orchestrator 生命周期
import { Mastra } from '@mastra/core/mastra';
// 引入 Pino 日志实现
// import { PinoLogger } from '@mastra/loggers';
// 引入 LibSQL 存储实现，用于保存可观测性和打分数据
// import { LibSQLStore } from '@mastra/libsql';
// 天气工作流定义
// 天气 Agent 配置
import { assistAgent } from './agents/assist-agent';
// 三个打分器：工具调用合理性、回答完整性、翻译质量

export const mastra = new Mastra({
  // 注册可用的 workflow、agent 和 scorer
  agents: { assistAgent },
  /*
  
  scorers: { toolCallAppropriatenessScorer, completenessScorer, translationScorer },
  storage: new LibSQLStore({
    // 将可观测性、得分等数据存储在内存中；如需持久化改为 file:../mastra.db
    url: ":memory:",
  }),
  logger: new PinoLogger({
    // 配置日志实例的名称与日志级别
    name: 'Mastra',
    level: 'info',
  }),
  telemetry: {
    // Telemetry 已弃用，将在 11 月 4 日版本删除
    enabled: false, 
  },
  observability: {
    // 启用默认与云端导出器，以捕获 AI tracing
    default: { enabled: true }, 
  },
   */
});
