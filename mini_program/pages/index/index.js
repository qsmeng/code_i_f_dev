Page({
  data: {
    name: 'world',
    greeting: '',
  },
  onInput(e) {
    this.setData({ name: e.detail.value });
  },
  async onGreet() {
    const name = this.data.name || 'world';
    try {
      const res = await wx.request({
        url: `http://localhost:8000/api/greet?name=${encodeURIComponent(name)}`,
        method: 'GET',
      });
      this.setData({ greeting: res.data.greeting });
    } catch (err) {
      this.setData({ greeting: '请求失败: ' + err.errMsg });
    }
  },
});
