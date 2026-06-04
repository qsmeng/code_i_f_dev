# Python 后端

安装并启动：

```bash
cd backend
python -m pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

接口示例：

- `GET /` 返回欢迎信息
- `GET /api/greet?name=你的名字` 返回问候内容
