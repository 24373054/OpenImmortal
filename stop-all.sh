#!/bin/bash

# 瀛州纪开发者社区停止脚本

PROJECT_DIR="/home/ubuntu/yz/Web3/订阅与开发者社区1.0"
PID_FILE="$PROJECT_DIR/.app.pid"
PORT=3107

echo "正在停止瀛州纪开发者社区..."

# 方法1: 通过PID文件停止
if [ -f "$PID_FILE" ]; then
    PID=$(cat "$PID_FILE")
    if ps -p $PID > /dev/null 2>&1; then
        echo "通过PID文件停止进程 (PID: $PID)..."
        kill $PID 2>/dev/null
        sleep 2
        if ps -p $PID > /dev/null 2>&1; then
            kill -9 $PID 2>/dev/null
        fi
    fi
    rm -f "$PID_FILE"
fi

# 方法2: 通过端口查找并停止所有相关进程（包括需要sudo的）
echo "检查端口 $PORT 上的进程..."

# 先尝试不用sudo
PIDS=$(lsof -ti:$PORT 2>/dev/null)

if [ -z "$PIDS" ]; then
    # 如果没找到，尝试用sudo
    PIDS=$(sudo lsof -ti:$PORT 2>/dev/null)
fi

if [ -n "$PIDS" ]; then
    echo "发现端口 $PORT 上的进程: $PIDS"
    for PID in $PIDS; do
        echo "停止进程 $PID..."
        # 先尝试普通kill
        kill $PID 2>/dev/null || sudo kill $PID 2>/dev/null
        sleep 1
        if ps -p $PID > /dev/null 2>&1; then
            echo "强制停止进程 $PID..."
            kill -9 $PID 2>/dev/null || sudo kill -9 $PID 2>/dev/null
        fi
    done
fi

# 方法3: 查找所有next-server进程
echo "检查 next-server 进程..."
# 通过netstat找到监听3107端口的进程PID
NEXT_PIDS=$(sudo netstat -tlnp 2>/dev/null | grep ":$PORT" | grep -o '[0-9]*/next-server' | cut -d'/' -f1)

if [ -n "$NEXT_PIDS" ]; then
    echo "发现 next-server 进程: $NEXT_PIDS"
    for PID in $NEXT_PIDS; do
        echo "停止 next-server 进程 $PID..."
        kill -9 $PID 2>/dev/null || sudo kill -9 $PID 2>/dev/null
    done
fi

# 方法4: 查找所有node进程监听3107端口
echo "检查 node 进程..."
NODE_PIDS=$(ps aux | grep "node" | grep "$PORT" | grep -v grep | awk '{print $2}')

if [ -n "$NODE_PIDS" ]; then
    echo "发现 node 进程: $NODE_PIDS"
    for PID in $NODE_PIDS; do
        echo "停止 node 进程 $PID..."
        kill -9 $PID 2>/dev/null || sudo kill -9 $PID 2>/dev/null
    done
fi

# 验证端口是否已释放
sleep 2
REMAINING=$(sudo lsof -ti:$PORT 2>/dev/null)

if [ -n "$REMAINING" ]; then
    echo "✗ 警告: 端口 $PORT 仍被占用，尝试最后清理..."
    sudo lsof -i:$PORT
    # 最后一次强制清理
    sudo lsof -ti:$PORT | xargs -r sudo kill -9 2>/dev/null
    sleep 1
    if sudo lsof -ti:$PORT > /dev/null 2>&1; then
        echo "✗ 错误: 无法释放端口 $PORT"
        exit 1
    else
        echo "✓ 应用已完全停止，端口 $PORT 已释放"
        exit 0
    fi
else
    echo "✓ 应用已完全停止，端口 $PORT 已释放"
    exit 0
fi
