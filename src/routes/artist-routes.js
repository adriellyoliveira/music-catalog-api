import {
    listArtists,
    showArtist,
    storeArtist,
    editArtist,
    removeArtist
} from '../controllers/artist-controller.js';
import {
    authenticate,
    authorizeAdmin
} from '../middlewares/authenticate.js';


export async function artistRoutes(request, response) {
    const { method } = request;
    const url = new URL(request.url, 'http://localhost');
    const pathname = url.pathname;
    const country = url.searchParams.get('country');

    if (method === 'GET' && pathname === '/artists') {
        listArtists(request, response, country);
        return true;
    }


    if (method === 'PUT' && /^\/artists\/\d+$/.test(pathname)) {
        const isAuthenticated = await authenticate(request, response);

        if (!isAuthenticated) {
            return true;
        }

        if (!authorizeAdmin(request, response)) {
            return true;
        }

        const id = Number(pathname.split('/')[2]);
        editArtist(request, response, id);
        return true;
    }


    if (method === 'POST' && pathname === '/artists') {
        const isAuthenticated = await authenticate(request, response);

        if (!isAuthenticated) {
            return true;
        }

        if (!authorizeAdmin(request, response)) {
            return true;
        }

        storeArtist(request, response);
        return true;
    }


    if (method === 'PUT' && /^\/artists\/\d+$/.test(pathname)) {
        const id = Number(pathname.split('/')[2]);

        editArtist(request, response, id);
        return true;
    }


    if (method === 'DELETE' && /^\/artists\/\d+$/.test(pathname)) {
        const isAuthenticated = await authenticate(request, response);

        if (!isAuthenticated) {
            return true;
        }

        if (!authorizeAdmin(request, response)) {
            return true;
        }

        const id = Number(pathname.split('/')[2]);
        removeArtist(request, response, id);
        return true;
    }


    if (pathname === '/artists') {
        response.writeHead(405, {
            'Content-Type': 'application/json; charset=utf-8',
            'Allow': 'GET, POST'
        });

        response.end(JSON.stringify({
            error: 'Method not allowed'
        }));

        return true;
    }

    if (/^\/artists\/\d+$/.test(pathname)) {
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