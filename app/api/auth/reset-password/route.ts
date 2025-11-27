import { NextRequest, NextResponse } from 'next/server';
import { userDb } from '@/lib/database';
import { hashPassword, verifyVerificationCode } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const { email, password, code } = await request.json();

    if (!email || !password || !code) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // 验证密码长度
    if (password.length < 6) {
      return NextResponse.json(
        { error: 'Password must be at least 6 characters' },
        { status: 400 }
      );
    }

    // 验证验证码
    if (!verifyVerificationCode(email, code, 'reset')) {
      return NextResponse.json(
        { error: 'Invalid or expired verification code' },
        { status: 400 }
      );
    }

    // 检查用户是否存在
    const user = userDb.findByEmail(email);
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // 哈希新密码
    const passwordHash = await hashPassword(password);

    // 更新密码
    userDb.updatePassword(email, passwordHash);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Password reset error:', error);
    return NextResponse.json(
      { error: 'Password reset failed' },
      { status: 500 }
    );
  }
}
