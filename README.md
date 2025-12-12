### 安装
1. 在项目根目录创建`tasks`目录，并在`tasks`目录下创建`items`目录，在`items`目录下复制`000-example-task.md`文件
2. 将 `010-task-workflow.mdc` 复制到 `.cursor/rules` 中


### 执行
在cursor中执行以下命令：
1. 创建任务
```
根据 @000-example-task.md 创建一个任务，任务为my-task任务描述任务描述
```
2. 执行任务
```
@010-task-workflow.mdc 执行 @001-my-task.md
```