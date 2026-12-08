import bcrypt from 'bcrypt';
import {
    createUser,
    getUserByEmail,
    getUserById
} from '../models/user-model.js';
import { readBody, parseBody } from '../utils/body.js';
import { randomBytes, createHash } from 'node:crypto';
import {
    createSession,
    deleteSessionByTokenHash
} from '../models/session-model.js';


export async function registerUser(request, response) {
    try {
        const body = await readBody(request);
        const data = parseBody(body);

        if (!data) {
            response.writeHead(400, {
                'Content-Type': 'application/json; charset=utf-8'
            });

            response.end(JSON.stringify({
                error: 'Invalid JSON body'
            }));

            return;
        }

        if (
            !data.name ||
            typeof data.name !== 'string' ||
            data.name.trim().length === 0 ||
            !data.email ||
            typeof data.email !== 'string' ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()) ||
            !data.password ||
            typeof data.password !== 'string' ||
            data.password.length < 8
        ) {
            response.writeHead(400, {
                'Content-Type': 'application/json; charset=utf-8'
            });

            response.end(JSON.stringify({
                error: 'Name, valid email and password (minimum 8 characters) are required'
            }));

            return;
        }

        const name = data.name.trim();
        const email = data.email.trim().toLowerCase();

        const existingUser = await getUserByEmail(email);

        if (existingUser) {
            response.writeHead(409, {
                'Content-Type': 'application/json; charset=utf-8'
            });

            response.end(JSON.stringify({
                error: 'Email already registered'
            }));

            return;
        }

        const passwordHash = await bcrypt.hash(data.password, 10);

        const userId = await createUser(
            name,
            email,
            passwordHash
        );

        const user = await getUserById(userId);

        response.writeHead(201, {
            'Content-Type': 'application/json; charset=utf-8'
        });

        response.end(JSON.stringify(user));

    } catch (error) {
        console.error('Error registering user:', error);

        response.writeHead(500, {
            'Content-Type': 'application/json; charset=utf-8'
        });

        response.end(JSON.stringify({
            error: 'Internal server error'
        }));
    }
}



export async function loginUser(request, response) {
    try {
        const body = await readBody(request);
        const data = parseBody(body);

        if (!data) {
            response.writeHead(400, {
                'Content-Type': 'application/json; charset=utf-8'
            });

            response.end(JSON.stringify({
                error: 'Invalid JSON body'
            }));

            return;
        }

        if (
            !data.email ||
            typeof data.email !== 'string' ||
            !data.password ||
            typeof data.password !== 'string'
        ) {
            response.writeHead(400, {
                'Content-Type': 'application/json; charset=utf-8'
            });

            response.end(JSON.stringify({
                error: 'Email and password are required'
            }));

            return;
        }

        const email = data.email.trim().toLowerCase();
        const user = await getUserByEmail(email);

        if (!user || !(await bcrypt.compare(data.password, user.password_hash))) {
            response.writeHead(401, {
                'Content-Type': 'application/json; charset=utf-8'
            });

            response.end(JSON.stringify({
                error: 'Invalid email or password'
            }));

            return;
        }


        const token = randomBytes(32).toString('hex');

        const tokenHash = createHash('sha256')
            .update(token)
            .digest('hex');

        const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

        await createSession(tokenHash, expiresAt, user.id);

        response.writeHead(200, {
            'Content-Type': 'application/json; charset=utf-8'
        });

        response.end(JSON.stringify({
            token,
            expiresAt,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        }));


    } catch (error) {
        console.error('Error logging in:', error);

        response.writeHead(500, {
            'Content-Type': 'application/json; charset=utf-8'
        });

        response.end(JSON.stringify({
            error: 'Internal server error'
        }));
    }
}


export async function logoutUser(request, response) {
    try {
        const authorization = request.headers.authorization;

        if (!authorization || !authorization.startsWith('Bearer ')) {
            response.writeHead(401, {
                'Content-Type': 'application/json; charset=utf-8'
            });

            response.end(JSON.stringify({
                error: 'Authentication token is required'
            }));

            return;
        }

        const token = authorization.slice(7).trim();

        if (!token) {
            response.writeHead(401, {
                'Content-Type': 'application/json; charset=utf-8'
            });

            response.end(JSON.stringify({
                error: 'Invalid authentication token'
            }));

            return;
        }

        const tokenHash = createHash('sha256')
            .update(token)
            .digest('hex');

        const deletedSessions = await deleteSessionByTokenHash(tokenHash);

        if (deletedSessions === 0) {
            response.writeHead(401, {
                'Content-Type': 'application/json; charset=utf-8'
            });

            response.end(JSON.stringify({
                error: 'Invalid authentication token'
            }));

            return;
        }

        response.writeHead(200, {
            'Content-Type': 'application/json; charset=utf-8'
        });

        response.end(JSON.stringify({
            message: 'Logged out successfully'
        }));

    } catch (error) {
        console.error('Error logging out:', error);

        response.writeHead(500, {
            'Content-Type': 'application/json; charset=utf-8'
        });

        response.end(JSON.stringify({
            error: 'Internal server error'
        }));
    }
}