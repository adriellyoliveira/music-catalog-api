import bcrypt from 'bcrypt';

import {
    createUser,
    getUserByEmail,
    getUserById
} from '../models/user-model.js';

import { readBody, parseBody } from '../utils/body.js';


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