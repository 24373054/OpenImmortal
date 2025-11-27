import { NextRequest, NextResponse } from 'next/server';
import { userDb } from '@/lib/database';
import { generateVerificationCode, saveVerificationCode } from '@/lib/auth';
import { sendVerificationCode } from '@/lib/email';

export async function POST(request: NextRequest) {
  try {
    const { email, type = 'login', locale = 'zh' } = await request.json();

    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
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

    // 根据类型检查用户是否存在
    const user = userDb.findByEmail(email);
    
    if (type === 'register' && user) {
      return NextResponse.json(
        { error: 'Email already registered' },
        { status: 409 }
      );
    }

    if ((type === 'login' || type === 'reset') && !user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // 生成验证码
    const code = generateVerificationCode();

    // 保存验证码到数据库
    saveVerificationCode(email, code, type as 'register' | 'login' | 'reset');

    // 发送邮件
    await sendVerificationCode(email, code, locale);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Send code error:', error);
    return NextResponse.json(
      { error: 'Failed to send verification code' },
      { status: 500 }
    );
  }
}
