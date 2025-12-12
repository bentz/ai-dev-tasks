**本文件仅作为示例，请勿修改**

## 示例任务

- id: IM-000
- status: idle
- priority: high
- module: src/
- description:
  - 任务描述1
  - 任务描述2
- commands:
  - npm run lint
- acceptance:
  - 不引入新的 TypeScript error 或 ESLint 报错
  - 模块内部逻辑清晰，符合单一职责原则，避免过度封装
  - 模块内部非必要不作对于现有服务等的额外封装，如有公共方法，可以提取
  - 模块对外暴露的API命名清晰，具备基本文档注释（JSDoc），仅暴露必要的API

