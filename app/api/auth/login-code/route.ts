import { NextRequest, NextResponse } from 'next/server';
import { userDb } from '@/lib/database';
import { verifyVerificationCode, createSession } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const { email, code } = await request.json();

    if (!email || !code) {
      return NextResponse.json(
        { error: 'Missing email or code' },
        { status: 400 }
      );
    }

    // 验证验证码
    if (!verifyVerificationCode(email, code, 'login')) {
      return NextResponse.json(
        { error: 'Invalid or expired verification code' },
        { status: 400 }
      );
    }

    // 查找用户
    const user = userDb.findByEmail(email);
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // 创建会话
    const sessionId = createSession(user.id);

    // 设置会话Cookie
    const response = NextResponse.json({ success: true });
    response.cookies.set('session', sessionId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 30 * 24 * 60 * 60, // 30天
      path: '/',
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Login failed' },
      { status: 500 }
    );
  }
}
