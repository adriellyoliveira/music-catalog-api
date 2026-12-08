import {
    listAlbums,
    showAlbum,
    storeAlbum,
    editAlbum,
    removeAlbum
} from '../controllers/album-controller.js';
import {
    authenticate,
    authorizeAdmin
} from '../middlewares/authenticate.js';

export async function albumRoutes(request, response) {
    const { method } = request;
    const url = new URL(request.url, 'http://localhost');
    const pathname = url.pathname;
    const albumId = pathname.match(/^\/albums\/(\d+)$/)?.[1];

    if (method === 'GET' && pathname === '/albums') {
        listAlbums(request, response);
        return true;
    }

    if (method === 'GET' && /^\/albums\/\d+$/.test(pathname)) {
        const id = Number(pathname.split('/')[2]);
        showAlbum(request, response, id);
        return true;
    }

    if (method === 'POST' && pathname === '/albums') {
        const isAuthenticated = await authenticate(request, response);

        if (!isAuthenticated) {
            return true;
        }

        if (!authorizeAdmin(request, response)) {
            return true;
        }

        storeAlbum(request, response);
        return true;
    }

    if (request.method === 'PUT' && albumId) {
        const isAuthenticated = await authenticate(request, response);

        if (!isAuthenticated) return true;

        if (!authorizeAdmin(request, response)) return true;

        editAlbum(request, response, albumId);
        return true;
    }

    if (request.method === 'DELETE' && albumId) {
        const isAuthenticated = await authenticate(request, response);

        if (!isAuthenticated) return true;

        if (!authorizeAdmin(request, response)) return true;

        removeAlbum(request, response, albumId);
        return true;
    }

    if (pathname === '/albums') {
        response.writeHead(405, {
            'Content-Type': 'application/json; charset=utf-8',
            'Allow': 'GET, POST'
        });

        response.end(JSON.stringify({
            error: 'Method not allowed'
        }));

        return true;
    }

    if (/^\/albums\/\d+$/.test(pathname)) {
        response.writeHead(405, {
            'Content-Type': 'application/json; charset=utf-8',
            'Allow': 'GET, PUT, DELETE'
        });

        response.end(JSON.stringify({
            error: 'Method not allowed'
        }));

        return true;
    }

    return false;
}