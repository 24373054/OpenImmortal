import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import { userDb, sessionDb, verificationCodeDb } from './database';

const SALT_ROUNDS = 10;

// 生成随机验证码
export function generateVerificationCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// 生成会话ID
export function generateSessionId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

// 哈希密码
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS);
}

// 验证密码
export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

// 保存验证码
export function saveVerificationCode(
  email: string,
  code: string,
  type: 'register' | 'login' | 'reset'
): void {
  verificationCodeDb.save(email, code, type);
}

// 验证验证码
export function verifyVerificationCode(
  email: string,
  code: string,
  type: 'register' | 'login' | 'reset'
): boolean {
  return verificationCodeDb.verify(email, code, type);
}

// 创建会话
export function createSession(userId: number): string {
  const sessionId = generateSessionId();
  sessionDb.create(sessionId, userId);
  return sessionId;
}

// 获取会话
export function getSession(sessionId: string) {
  return sessionDb.get(sessionId);
}

// 删除会话
export function deleteSession(sessionId: string): void {
  sessionDb.delete(sessionId);
}

// 设置会话Cookie
export function setSessionCookie(sessionId: string): void {
  const cookieStore = cookies();
  cookieStore.set('session', sessionId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 30 * 24 * 60 * 60, // 30天
    path: '/',
  });
}

// 清除会话Cookie
export function clearSessionCookie(): void {
  const cookieStore = cookies();
  cookieStore.delete('session');
}

// 获取当前用户
export function getCurrentUser() {
  const cookieStore = cookies();
  const sessionId = cookieStore.get('session')?.value;
  
  if (!sessionId) {
    return null;
  }

  const session = getSession(sessionId);
  if (!session) {
    return null;
  }

  return userDb.findById(session.user_id);
}
