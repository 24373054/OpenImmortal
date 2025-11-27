# 快速开始指南

## 立即部署（3步完成）

### 第1步：配置SSL证书

```bash
# 安装Certbot
sudo apt install certbot python3-certbot-nginx -y

# 获取SSL证书
sudo certbot certonly --nginx -d open.matrixlab.work
```

### 第2步：配置Nginx

```bash
cd /home/ubuntu/yz/Web3/订阅与开发者社区1.0

# 复制Nginx配置
sudo cp nginx.conf /etc/nginx/sites-available/open.matrixlab.work
sudo ln -s /etc/nginx/sites-available/open.matrixlab.work /etc/nginx/sites-enabled/

# 测试并重载Nginx
sudo nginx -t && sudo systemctl reload nginx
```

### 第3步：启动应用

```bash
# 启动应用（自动构建）
./start-all.sh
```

## 验证部署

```bash
# 本地测试
curl http://localhost:3107

# 远程测试
curl https://open.matrixlab.work
```

## 常用命令

```bash
# 启动
./start-all.sh

# 停止
./stop-all.sh

# 查看日志
tail -f logs/app.log

# 查看进程
ps aux | grep node

# 查看端口
lsof -i :3107
```

## 访问网站

- **本地**: http://localhost:3107
- **线上**: https://open.matrixlab.work

## 默认功能

1. **登录页面**: 首页即登录页，使用邮箱验证码登录
2. **等候名单**: 收集用户信息
3. **开发公告**: 查看游戏开发进度
4. **进度展示**: 可视化项目里程碑
5. **主题切换**: 浅色/深色模式
6. **语言切换**: 中文/英文

## 数据位置

- **用户数据**: `数据/waiting-list.json`
- **应用日志**: `logs/app.log`
- **构建日志**: `logs/build.log`

## 需要帮助？

查看详细文档：
- `README.md` - 项目说明
- `DEPLOYMENT.md` - 完整部署指南
- `PROJECT_SUMMARY.md` - 项目总结

## 故障排查

### 端口被占用
```bash
# 查找占用进程
lsof -i :3107
# 结束进程
kill -9 <PID>
```

### 应用无法启动
```bash
# 查看错误日志
cat logs/app.log
# 检查Node.js版本（需要 >= 18）
node --version
```

### SSL证书问题
```bash
# 检查证书
sudo certbot certificates
# 手动续期
sudo certbot renew
```

## 完成！

部署完成后，访问 https://open.matrixlab.work 开始使用！
