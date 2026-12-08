import {
    listAlbums,
    showAlbum,
    storeAlbum,
    editAlbum,
    removeAlbum
} from '../controllers/album-controller.js';

export function albumRoutes(request, response) {
    const { method } = request;
    const url = new URL(request.url, 'http://localhost');
    const pathname = url.pathname;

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
        storeAlbum(request, response);
        return true;
    }

    if (method === 'PUT' && /^\/albums\/\d+$/.test(pathname)) {
        const id = Number(pathname.split('/')[2]);
        editAlbum(request, response, id);
        return true;
    }

    if (method === 'DELETE' && /^\/albums\/\d+$/.test(pathname)) {
        const id = Number(pathname.split('/')[2]);
        removeAlbum(request, response, id);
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