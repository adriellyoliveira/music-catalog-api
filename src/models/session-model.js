import db from '../config/db.js';

export async function createSession(tokenHash, expiresAt, userId) {
    const [result] = await db.execute(
        'INSERT INTO sessions (token_hash, expires_at, user_id) VALUES (?, ?, ?)',
        [tokenHash, expiresAt, userId]
    );

    return result.insertId;
}


export async function getSessionByTokenHash(tokenHash) {
    const [sessions] = await db.execute(
        `SELECT
            sessions.id,
            sessions.token_hash,
            sessions.expires_at,
            users.id AS userId,
            users.name,
            users.email,
            users.role
        FROM sessions
        INNER JOIN users ON sessions.user_id = users.id
        WHERE sessions.token_hash = ?`,
        [tokenHash]
    );

    return sessions[0];
}


export async function deleteSessionByTokenHash(tokenHash) {
    const [result] = await db.execute(
        'DELETE FROM sessions WHERE token_hash = ?',
        [tokenHash]
    );

    return result.affectedRows;
}
