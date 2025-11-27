PRAGMA foreign_keys=OFF;
BEGIN TRANSACTION;
CREATE TABLE users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    );
INSERT INTO users VALUES(1,'2315766973@qq.com','$2a$10$H5HteqCFlMcC6jSLwYRkFuswszr49gxQbVeH2DJTQqoy9m3GKC6Rm',1764193316688,1764193316688);
INSERT INTO users VALUES(2,'24373054@buaa.edu.cn','$2a$10$1cipn0uM3HRKYdXJfC8LReK.qPNd8a3ZwVaJ.EvXynufLnfwbKmC6',1764193661776,1764193661776);
INSERT INTO users VALUES(3,'y.z.bryce.25.26@gmail.com','$2a$10$zYfAHNEBUv7qw42KejCHwOUZJzQ4pvHheXSUNP/uV7cdWMGU2IL36',1764225666917,1764225666917);
INSERT INTO users VALUES(4,'ex0nua6a2g@iwatermail.com','$2a$10$U5LKPdhQXhP/wRqj4KxwBuPF8vN05jYpg0/.g2WwnA3mjx.V4TnLS',1764243805504,1764243805504);
INSERT INTO users VALUES(5,'moorefoss1223@outlook.com','$2a$10$ZTmrjk/R0m5ZYE8lhDqq..bqUGk9iYN0ktNjdZidS6hhAa0U8cUV2',1764243882846,1764243882846);
INSERT INTO users VALUES(6,'23374155@buaa.edu.cn','$2a$10$Q6m.p5Vbw2yGNRs4XCtnwe8rue7sXFczMVfDqquDP74rPqCAc8XAi',1764243904594,1764243904594);
INSERT INTO users VALUES(7,'peng_bo@buaa.edu.cn','$2a$10$Tfy3Sav7zDGRze5.5KYIN.5ZLkRe5ATWHUxwWl5qoLZS3FQmzIT5u',1764254388627,1764254388627);
CREATE TABLE waiting_list (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      interests TEXT NOT NULL,
      custom_message TEXT,
      created_at INTEGER NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
    );
INSERT INTO waiting_list VALUES(1,1,'Yz','2315766973@qq.com','["web3Tech","community"]','Hhhha',1764193369658);
INSERT INTO waiting_list VALUES(2,2,'杨卓','24373054@buaa.edu.cn','["gamePlay","aiNarrative","web3Tech"]','好',1764193725709);
INSERT INTO waiting_list VALUES(3,1,'yyyyz','2315@qq.com','["aiNarrative"]','22',1764194759910);
INSERT INTO waiting_list VALUES(5,4,'姓名','ex0nua6a2g@iwatermail.com','[]',NULL,1764243866271);
CREATE TABLE verification_codes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL,
      code TEXT NOT NULL,
      type TEXT NOT NULL,
      expires_at INTEGER NOT NULL,
      created_at INTEGER NOT NULL
    );
CREATE TABLE sessions (
      id TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL,
      expires_at INTEGER NOT NULL,
      created_at INTEGER NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
INSERT INTO sessions VALUES('08v8lmhbmv6jmihd7kns',4,1766835805528,1764243805528);
INSERT INTO sessions VALUES('d1p0k52aoemihd98bn',5,1766835882851,1764243882852);
INSERT INTO sessions VALUES('dnakl5faq3emihd9p3p',6,1766835904597,1764243904597);
INSERT INTO sessions VALUES('r4g8zc5f8kdmihjiemu',7,1766846388630,1764254388630);
INSERT INTO sessions VALUES('m714xvdx38mihnrlht',1,1766853535889,1764261535889);
INSERT INTO sqlite_sequence VALUES('verification_codes',8);
INSERT INTO sqlite_sequence VALUES('users',7);
INSERT INTO sqlite_sequence VALUES('waiting_list',5);
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_verification_codes_email ON verification_codes(email);
CREATE INDEX idx_sessions_user_id ON sessions(user_id);
CREATE INDEX idx_waiting_list_email ON waiting_list(email);
COMMIT;
