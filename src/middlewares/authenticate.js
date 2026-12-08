import { createHash } from 'node:crypto';
import { getSessionByTokenHash } from '../models/session-model.js';

export async function authenticate(request, response) {
    try {
        const authorization = request.headers.authorization;

        if (!authorization || !authorization.startsWith('Bearer ')) {
            response.writeHead(401, {
                'Content-Type': 'application/json; charset=utf-8'
            });

            response.end(JSON.stringify({
                error: 'Authentication token is required'
            }));

            return false;
        }

        const token = authorization.slice(7).trim();

        if (!token) {
            response.writeHead(401, {
                'Content-Type': 'application/json; charset=utf-8'
            });

            response.end(JSON.stringify({
                error: 'Invalid authentication token'
            }));

            return false;
        }

        const tokenHash = createHash('sha256')
            .update(token)
            .digest('hex');

        const session = await getSessionByTokenHash(tokenHash);

        if (!session || new Date(session.expires_at) <= new Date()) {
            response.writeHead(401, {
                'Content-Type': 'application/json; charset=utf-8'
            });

            response.end(JSON.stringify({
                error: 'Invalid or expired authentication token'
            }));

            return false;
        }

        request.user = {
            id: session.userId,
            name: session.name,
            email: session.email,
            role: session.role
        };

        return true;

    } catch (error) {
        console.error('Authentication error:', error);

        response.writeHead(500, {
            'Content-Type': 'application/json; charset=utf-8'
        });

        response.end(JSON.stringify({
            error: 'Internal server error'
        }));

        return false;
    }
}


export function authorizeAdmin(request, response) {
    if (request.user.role !== 'admin') {
        response.writeHead(403, {
            'Content-Type': 'application/json; charset=utf-8'
        });

        response.end(JSON.stringify({
            error: 'Administrator permission required'
        }));

        return false;
    }

    return true;
}