import { listArtists } from '../controllers/artist-controller.js';

export function artistRoutes(request, response) {
    const { method, url } = request;

    if (method === 'GET' && url === '/artists') {
        listArtists(request, response);
        return true;
    }

    return false;
}