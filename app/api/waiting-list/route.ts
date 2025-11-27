import { NextRequest, NextResponse } from 'next/server';
import { waitingListDb, userDb, sessionDb } from '@/lib/database';

export async function POST(request: NextRequest) {
  try {
    const { name, email, interests, customMessage } = await request.json();

    if (!name || !email || !interests || !Array.isArray(interests)) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // 验证邮箱格式
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // 检查是否已在等候名单
    if (waitingListDb.existsByEmail(email)) {
      return NextResponse.json(
        { error: 'Email already in waiting list' },
        { status: 409 }
      );
    }

    // 获取当前用户ID（如果已登录）
    const sessionId = request.cookies.get('session')?.value;
    let userId: number | null = null;
    
    if (sessionId) {
      const session = sessionDb.get(sessionId);
      if (session) {
        userId = session.user_id;
      }
    }

    // 添加到等候名单
    waitingListDb.add(userId, name, email, interests, customMessage);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Waiting list error:', error);
    return NextResponse.json(
      { error: 'Failed to add to waiting list' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const count = waitingListDb.getCount();
    return NextResponse.json({ count });
  } catch (error) {
    console.error('Get waiting list count error:', error);
    return NextResponse.json(
      { error: 'Failed to get count' },
      { status: 500 }
    );
  }
}
