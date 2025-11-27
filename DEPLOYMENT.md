# 部署指南

## 1. 安装依赖

```bash
cd /home/ubuntu/yz/Web3/订阅与开发者社区1.0
npm install
```

## 2. 配置SSL证书

### 安装Certbot

```bash
sudo apt update
sudo apt install certbot python3-certbot-nginx -y
```

### 获取SSL证书

```bash
sudo certbot certonly --nginx -d open.matrixlab.work
```

按照提示输入邮箱地址，证书将自动安装到：
- `/etc/letsencrypt/live/open.matrixlab.work/fullchain.pem`
- `/etc/letsencrypt/live/open.matrixlab.work/privkey.pem`

### 自动续期

Certbot会自动配置续期，检查续期配置：

```bash
sudo systemctl status certbot.timer
```

手动测试续期：

```bash
sudo certbot renew --dry-run
```

## 3. 配置Nginx

### 复制配置文件

```bash
sudo cp nginx.conf /etc/nginx/sites-available/open.matrixlab.work
sudo ln -s /etc/nginx/sites-available/open.matrixlab.work /etc/nginx/sites-enabled/
```

### 测试配置

```bash
sudo nginx -t
```

### 重载Nginx

```bash
sudo systemctl reload nginx
```

## 4. 启动应用

### 构建并启动

```bash
./start-all.sh
```

### 检查状态

```bash
# 查看进程
ps aux | grep node

# 查看日志
tail -f logs/app.log

# 测试端口
curl http://localhost:3107
```

## 5. 验证部署

### 本地测试

```bash
curl http://localhost:3107
```

### 远程测试

```bash
curl https://open.matrixlab.work
```

## 6. 防火墙配置

确保防火墙允许HTTP和HTTPS流量：

```bash
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw status
```

## 7. 停止应用

```bash
./stop-all.sh
```

## 8. 日志管理

### 查看应用日志

```bash
tail -f logs/app.log
```

### 查看Nginx日志

```bash
sudo tail -f /var/log/nginx/open.matrixlab.work.access.log
sudo tail -f /var/log/nginx/open.matrixlab.work.error.log
```

### 清理日志

```bash
# 清理应用日志
> logs/app.log

# 清理构建日志
> logs/build.log
```

## 9. 数据备份

### 备份用户数据

```bash
# 创建备份目录
mkdir -p backups

# 备份数据
cp -r 数据 backups/数据-$(date +%Y%m%d-%H%M%S)
```

### 恢复数据

```bash
# 从备份恢复
cp -r backups/数据-YYYYMMDD-HHMMSS/* 数据/
```

## 10. 故障排查

### 应用无法启动

1. 检查端口是否被占用：
```bash
lsof -i :3107
```

2. 检查Node.js版本：
```bash
node --version  # 需要 >= 18
```

3. 查看错误日志：
```bash
cat logs/app.log
```

### SSL证书问题

1. 检查证书有效期：
```bash
sudo certbot certificates
```

2. 手动续期：
```bash
sudo certbot renew
```

### Nginx配置问题

1. 测试配置：
```bash
sudo nginx -t
```

2. 查看错误日志：
```bash
sudo tail -f /var/log/nginx/error.log
```

## 11. 性能优化

### PM2管理（可选）

如果需要更好的进程管理，可以使用PM2：

```bash
# 安装PM2
npm install -g pm2

# 创建PM2配置
cat > ecosystem.config.js << 'EOF'
module.exports = {
  apps: [{
    name: 'yingzhou-community',
    script: 'npm',
    args: 'start',
    cwd: '/home/ubuntu/yz/Web3/订阅与开发者社区1.0',
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '1G',
    env: {
      NODE_ENV: 'production',
      PORT: 3107
    }
  }]
};
EOF

# 启动
pm2 start ecosystem.config.js

# 保存配置
pm2 save

# 开机自启
pm2 startup
```

## 12. 监控

### 查看应用状态

```bash
# 使用PM2
pm2 status
pm2 logs yingzhou-community

# 或使用系统命令
ps aux | grep node
netstat -tlnp | grep 3107
```

### 系统资源监控

```bash
# CPU和内存使用
top

# 磁盘使用
df -h

# 网络连接
ss -tunlp | grep 3107
```

## 13. 更新部署

### 更新代码

```bash
# 停止应用
./stop-all.sh

# 拉取最新代码（如果使用Git）
# git pull

# 安装依赖
npm install

# 启动应用
./start-all.sh
```

## 14. 安全建议

1. **定期更新依赖**：
```bash
npm audit
npm audit fix
```

2. **限制文件权限**：
```bash
chmod 600 数据/*.json
```

3. **配置防火墙**：
```bash
sudo ufw enable
sudo ufw allow 22/tcp  # SSH
sudo ufw allow 80/tcp  # HTTP
sudo ufw allow 443/tcp # HTTPS
```

4. **定期备份**：
设置cron任务自动备份数据

## 15. 环境变量（可选）

如果需要配置环境变量，创建`.env`文件：

```bash
cat > .env << 'EOF'
NODE_ENV=production
PORT=3107
EOF
```

## 完成！

部署完成后，访问 https://open.matrixlab.work 查看网站。
