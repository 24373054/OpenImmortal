#!/bin/bash

# 瀛州纪开发者社区启动脚本
# 端口: 3107

PROJECT_DIR="/home/ubuntu/yz/Web3/订阅与开发者社区1.0"
LOG_DIR="$PROJECT_DIR/logs"
PID_FILE="$PROJECT_DIR/.app.pid"

# 创建日志目录
mkdir -p "$LOG_DIR"

# 检查是否已经在运行
if [ -f "$PID_FILE" ]; then
    PID=$(cat "$PID_FILE")
    if ps -p $PID > /dev/null 2>&1; then
        echo "应用已经在运行 (PID: $PID)"
        exit 1
    fi
fi

echo "正在启动瀛州纪开发者社区..."

# 进入项目目录
cd "$PROJECT_DIR"

# 构建项目
echo "构建项目..."
npm run build >> "$LOG_DIR/build.log" 2>&1

if [ $? -ne 0 ]; then
    echo "构建失败，请查看 $LOG_DIR/build.log"
    exit 1
fi

# 启动应用
echo "启动应用..."
nohup npm start >> "$LOG_DIR/app.log" 2>&1 &
echo $! > "$PID_FILE"

sleep 2

# 检查是否启动成功
if ps -p $(cat "$PID_FILE") > /dev/null 2>&1; then
    echo "✓ 瀛州纪开发者社区启动成功!"
    echo "  - 端口: 3107"
    echo "  - PID: $(cat $PID_FILE)"
    echo "  - 日志: $LOG_DIR/app.log"
    echo "  - 访问: http://localhost:3107"
else
    echo "✗ 启动失败，请查看日志"
    rm -f "$PID_FILE"
    exit 1
fi
