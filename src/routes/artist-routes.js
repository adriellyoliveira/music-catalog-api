import { listArtists } from '../controllers/artist-controller.js';

export function artistRoutes(request, response) {
    const { method } = request;
    const url = new URL(request.url, 'http://localhost');
    const pathname = url.pathname;
    const country = url.searchParams.get('country');

    if (method === 'GET' && pathname === '/artists') {
        listArtists(request, response, country);
        return true;
    }

    return false;
}