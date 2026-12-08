import { artistRoutes } from './artist-routes.js';
import { albumRoutes } from './album-routes.js';

export function router(request, response) {
    const artistRouteFound = artistRoutes(request, response);

    if (artistRouteFound) {
        return;
    }

    const albumRouteFound = albumRoutes(request, response);

    if (albumRouteFound) {
        return;
    }

    response.writeHead(404, {
        'Content-Type': 'application/json; charset=utf-8'
    });

    response.end(JSON.stringify({
        error: 'Route not found'
    }));
}