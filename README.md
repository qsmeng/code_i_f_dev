# code_i_f_dev

这是一个 Python 后端 + Web 前端 + React Native App + 微信小程序 的基础开发环境模板。

## 目录说明

- `backend/` - Python FastAPI 后端
- `web/` - React + Vite Web 前端
- `app/` - Expo React Native 移动 App 模板
- `mini_program/` - 微信小程序基础目录
- `.devcontainer/` - 开发容器配置

## 运行方式

1. 启动 Python 后端：
   ```bash
   cd backend
   python -m pip install -r requirements.txt
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

2. 启动 Web 前端：
   ```bash
   cd web
   npm install
   npm run dev
   ```

3. 启动 App：
   ```bash
   cd app
   npm install
   npm start
   ```

4. 微信小程序：
   使用微信开发者工具打开 `mini_program/` 目录。
