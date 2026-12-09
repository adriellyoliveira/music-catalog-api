import db from '../config/db.js';

export async function createUser(name, email, passwordHash) {
    const [result] = await db.execute(
        'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)',
        [name, email, passwordHash]
    );

    return result.insertId;
}

export async function getUserByEmail(email) {
    const [users] = await db.execute(
        'SELECT id, name, email, password_hash, role FROM users WHERE email = ?',
        [email]
    );

    return users[0];
}

export async function getUserById(id) {
    const [users] = await db.execute(
        'SELECT id, name, email, role FROM users WHERE id = ?',
        [id]
    );

    return users[0];
}