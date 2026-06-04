import { useState } from 'react';

export default function App() {
  const [name, setName] = useState('world');
  const [greeting, setGreeting] = useState('');

  const askBackend = async () => {
    try {
      const res = await fetch(
        `http://localhost:8000/api/greet?name=${encodeURIComponent(name)}`
      );
      const data = await res.json();
      setGreeting(data.greeting);
    } catch (err) {
      setGreeting('请求失败：' + err.message);
    }
  };

  return (
    <div className="container">
      <h1>React + Vite 前端示例</h1>
      <p>点击按钮请求 Python 后端接口。</p>
      <input
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="输入名字"
      />
      <button onClick={askBackend}>请求后端</button>
      <pre>{greeting}</pre>
    </div>
  );
}
