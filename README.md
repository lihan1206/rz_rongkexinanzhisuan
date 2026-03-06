# 融科信安智算一体机本地知识库缓存优化系统

## 🛠 技术栈
- **Frontend**: React 18 + Vite + Ant Design + Tailwind CSS
- **Backend**: FastAPI (Python 3.11) + SQLAlchemy + Pydantic
- **Database**: MySQL 8.0
- **Cache**: Redis 7.0

## 🚀 启动指南 (How to Run)
1. 确保 Docker Desktop 已启动。
2. 在项目根目录执行：
   ```bash
   docker compose up --build
   ```
3. 构建并启动完成后，访问服务地址。

## 🔗 服务地址 (Services)
- **前端页面**: [http://localhost:3001](http://localhost:3001)
- **后端 API 文档 (Swagger)**: [http://localhost:8001/docs](http://localhost:8001/docs)
- **数据库**: `localhost:3307` (用户: root / 密码: root)
- **缓存 (Redis)**: `localhost:6380` (无密码)

## 🧪 测试账号
- **管理员**: `admin` / `123456`

## ✨ 核心特性
1. **多级缓存架构**: 实现内存级与 Redis 级双重缓存，大幅提升热点知识检索速度。
2. **智能检索**: 支持自然语言模拟向量相似度匹配，返回高置信度结果。
3. **现代 UI/UX**: 基于 Ant Design 5.0，响应式设计，全局微交互反馈。
4. **安全审计**: 完整的 RBAC 权限控制与审计日志记录。
5. **高性能监控**: 实时数据看板，监控 CPU、内存及缓存命中率。

## 🛡️ 注意事项
- 第一次启动时，系统会自动初始化数据库并填充演示数据。
- 删除操作均配有 UI 二次确认弹窗，确保操作安全。
