import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

const DB_DIR = path.join(process.cwd(), '数据');
const DB_PATH = path.join(DB_DIR, 'community.db');

// 确保数据目录存在
if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
}

// 创建数据库连接
const db = new Database(DB_PATH);

// 启用外键约束
db.pragma('foreign_keys = ON');

// 初始化数据库表
function initDatabase() {
  // 用户表
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    )
  `);

  // 等候名单表
  db.exec(`
    CREATE TABLE IF NOT EXISTS waiting_list (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      interests TEXT NOT NULL,
      custom_message TEXT,
      created_at INTEGER NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
    )
  `);

  // 验证码表
  db.exec(`
    CREATE TABLE IF NOT EXISTS verification_codes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL,
      code TEXT NOT NULL,
      type TEXT NOT NULL,
      expires_at INTEGER NOT NULL,
      created_at INTEGER NOT NULL
    )
  `);

  // 会话表
  db.exec(`
    CREATE TABLE IF NOT EXISTS sessions (
      id TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL,
      expires_at INTEGER NOT NULL,
      created_at INTEGER NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    )
  `);

  // 创建索引
  db.exec(`
    CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
    CREATE INDEX IF NOT EXISTS idx_verification_codes_email ON verification_codes(email);
    CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id);
    CREATE INDEX IF NOT EXISTS idx_waiting_list_email ON waiting_list(email);
  `);
}

// 初始化数据库
initDatabase();

// 用户相关操作
export const userDb = {
  // 创建用户
  create: (email: string, passwordHash: string) => {
    const now = Date.now();
    const stmt = db.prepare(`
      INSERT INTO users (email, password_hash, created_at, updated_at)
      VALUES (?, ?, ?, ?)
    `);
    const result = stmt.run(email, passwordHash, now, now);
    return result.lastInsertRowid;
  },

  // 根据邮箱查找用户
  findByEmail: (email: string) => {
    const stmt = db.prepare('SELECT * FROM users WHERE email = ?');
    return stmt.get(email) as { id: number; email: string; password_hash: string; created_at: number; updated_at: number } | undefined;
  },

  // 根据ID查找用户
  findById: (id: number) => {
    const stmt = db.prepare('SELECT * FROM users WHERE id = ?');
    return stmt.get(id) as { id: number; email: string; password_hash: string; created_at: number; updated_at: number } | undefined;
  },

  // 更新密码
  updatePassword: (email: string, passwordHash: string) => {
    const stmt = db.prepare('UPDATE users SET password_hash = ?, updated_at = ? WHERE email = ?');
    stmt.run(passwordHash, Date.now(), email);
  },

  // 获取所有用户
  getAll: () => {
    const stmt = db.prepare('SELECT id, email, created_at FROM users ORDER BY created_at DESC');
    return stmt.all();
  }
};

// 等候名单相关操作
export const waitingListDb = {
  // 添加到等候名单
  add: (userId: number | null, name: string, email: string, interests: string[], customMessage?: string) => {
    const stmt = db.prepare(`
      INSERT INTO waiting_list (user_id, name, email, interests, custom_message, created_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    const result = stmt.run(userId, name, email, JSON.stringify(interests), customMessage || null, Date.now());
    return result.lastInsertRowid;
  },

  // 检查邮箱是否已在等候名单
  existsByEmail: (email: string) => {
    const stmt = db.prepare('SELECT COUNT(*) as count FROM waiting_list WHERE email = ?');
    const result = stmt.get(email) as { count: number };
    return result.count > 0;
  },

  // 获取等候名单数量
  getCount: () => {
    const stmt = db.prepare('SELECT COUNT(*) as count FROM waiting_list');
    const result = stmt.get() as { count: number };
    return result.count;
  },

  // 获取所有等候名单
  getAll: () => {
    const stmt = db.prepare('SELECT * FROM waiting_list ORDER BY created_at DESC');
    return stmt.all();
  }
};

// 验证码相关操作
export const verificationCodeDb = {
  // 保存验证码
  save: (email: string, code: string, type: 'register' | 'login' | 'reset', expiresInMinutes: number = 5) => {
    const expiresAt = Date.now() + expiresInMinutes * 60 * 1000;
    const stmt = db.prepare(`
      INSERT INTO verification_codes (email, code, type, expires_at, created_at)
      VALUES (?, ?, ?, ?, ?)
    `);
    stmt.run(email, code, type, expiresAt, Date.now());
  },

  // 验证验证码
  verify: (email: string, code: string, type: 'register' | 'login' | 'reset') => {
    const stmt = db.prepare(`
      SELECT * FROM verification_codes 
      WHERE email = ? AND code = ? AND type = ? AND expires_at > ?
      ORDER BY created_at DESC
      LIMIT 1
    `);
    const result = stmt.get(email, code, type, Date.now());
    
    if (result) {
      // 删除已使用的验证码
      const deleteStmt = db.prepare('DELETE FROM verification_codes WHERE email = ? AND type = ?');
      deleteStmt.run(email, type);
      return true;
    }
    return false;
  },

  // 清理过期验证码
  cleanExpired: () => {
    const stmt = db.prepare('DELETE FROM verification_codes WHERE expires_at < ?');
    stmt.run(Date.now());
  }
};

// 会话相关操作
export const sessionDb = {
  // 创建会话
  create: (sessionId: string, userId: number, expiresInDays: number = 30) => {
    const expiresAt = Date.now() + expiresInDays * 24 * 60 * 60 * 1000;
    const stmt = db.prepare(`
      INSERT INTO sessions (id, user_id, expires_at, created_at)
      VALUES (?, ?, ?, ?)
    `);
    stmt.run(sessionId, userId, expiresAt, Date.now());
  },

  // 获取会话
  get: (sessionId: string) => {
    const stmt = db.prepare('SELECT * FROM sessions WHERE id = ? AND expires_at > ?');
    return stmt.get(sessionId, Date.now()) as { id: string; user_id: number; expires_at: number; created_at: number } | undefined;
  },

  // 删除会话
  delete: (sessionId: string) => {
    const stmt = db.prepare('DELETE FROM sessions WHERE id = ?');
    stmt.run(sessionId);
  },

  // 清理过期会话
  cleanExpired: () => {
    const stmt = db.prepare('DELETE FROM sessions WHERE expires_at < ?');
    stmt.run(Date.now());
  }
};

// 定期清理过期数据
setInterval(() => {
  verificationCodeDb.cleanExpired();
  sessionDb.cleanExpired();
}, 60 * 60 * 1000); // 每小时清理一次

export default db;
