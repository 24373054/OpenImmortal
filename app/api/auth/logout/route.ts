import { NextRequest, NextResponse } from 'next/server';
import { sessionDb } from '@/lib/database';

export async function POST(request: NextRequest) {
  try {
    const sessionId = request.cookies.get('session')?.value;

    if (sessionId) {
      // 删除数据库中的会话
      sessionDb.delete(sessionId);
    }

    // 清除Cookie
    const response = NextResponse.json({ success: true });
    response.cookies.delete('session');

    return response;
  } catch (error) {
    console.error('Logout error:', error);
    return NextResponse.json(
      { error: 'Logout failed' },
      { status: 500 }
    );
  }
}
