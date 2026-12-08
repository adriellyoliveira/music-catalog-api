import {
    registerUser,
    loginUser,
    logoutUser
} from '../controllers/auth-controller.js';

export function authRoutes(request, response) {
    const { pathname } = new URL(request.url, 'http://localhost');

    if (pathname === '/auth/register') {
        if (request.method === 'POST') {
            registerUser(request, response);
            return true;
        }

        response.writeHead(405, {
            'Content-Type': 'application/json; charset=utf-8',
            'Allow': 'POST'
        });

        response.end(JSON.stringify({
            error: 'Method not allowed'
        }));

        return true;
    }

    if (pathname === '/auth/login') {
        if (request.method === 'POST') {
            loginUser(request, response);
            return true;
        }

        response.writeHead(405, {
            'Content-Type': 'application/json; charset=utf-8',
            'Allow': 'POST'
        });

        response.end(JSON.stringify({
            error: 'Method not allowed'
        }));

        return true;
    }

    if (pathname === '/auth/logout') {
        if (request.method === 'POST') {
            logoutUser(request, response);
            return true;
        }

        response.writeHead(405, {
            'Content-Type': 'application/json; charset=utf-8',
            'Allow': 'POST'
        });

        response.end(JSON.stringify({
            error: 'Method not allowed'
        }));

        return true;
    }

    return false;
}