import {
    listArtists,
    showArtist,
    storeArtist,
    editArtist,
    removeArtist
} from '../controllers/artist-controller.js';

export function artistRoutes(request, response) {
    const { method } = request;
    const url = new URL(request.url, 'http://localhost');
    const pathname = url.pathname;
    const country = url.searchParams.get('country');

    if (method === 'GET' && pathname === '/artists') {
        listArtists(request, response, country);
        return true;
    }

    if (method === 'GET' && /^\/artists\/\d+$/.test(pathname)) {
        const id = Number(pathname.split('/')[2]);

        showArtist(request, response, id);
        return true;
    }

    if (method === 'POST' && pathname === '/artists') {
        storeArtist(request, response);
        return true;
    }

    if (method === 'PUT' && /^\/artists\/\d+$/.test(pathname)) {
        const id = Number(pathname.split('/')[2]);

        editArtist(request, response, id);
        return true;
    }

    if (method === 'DELETE' && /^\/artists\/\d+$/.test(pathname)) {
        const id = Number(pathname.split('/')[2]);

        removeArtist(request, response, id);
        return true;
    }

    return false;
}