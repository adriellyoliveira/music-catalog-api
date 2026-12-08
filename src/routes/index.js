import { artistRoutes } from './artist-routes.js';
import { albumRoutes } from './album-routes.js';
import { authRoutes } from './auth-routes.js';

export async function router(request, response) {
    const artistRouteFound = await artistRoutes(request, response);

    if (artistRouteFound) {
        return;
    }

    const albumRouteFound = await albumRoutes(request, response);

    if (albumRouteFound) {
        return;
    }

    const authRouteFound = authRoutes(request, response);

    if (authRouteFound) {
        return;
    }

    response.writeHead(404, {
        'Content-Type': 'application/json; charset=utf-8'
    });

    response.end(JSON.stringify({
        error: 'Route not found'
    }));
}