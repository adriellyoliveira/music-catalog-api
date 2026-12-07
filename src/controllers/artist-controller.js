import { getAllArtists, getArtistById } from '../models/artist-model.js';

export async function listArtists(request, response, country) {
    try {
        const artists = await getAllArtists(country);

        response.writeHead(200, {
            'Content-Type': 'application/json; charset=utf-8'
        });

        response.end(JSON.stringify(artists));

    } catch (error) {
        console.error('Error fetching artists:', error);

        response.writeHead(500, {
            'Content-Type': 'application/json; charset=utf-8'
        });

        response.end(JSON.stringify({
            error: 'Internal server error'
        }));
    }
}

export async function showArtist(request, response, id) {
    try {
        const artist = await getArtistById(id);

        if (!artist) {
            response.writeHead(404, {
                'Content-Type': 'application/json; charset=utf-8'
            });

            response.end(JSON.stringify({
                error: 'Artist not found'
            }));

            return;
        }

        response.writeHead(200, {
            'Content-Type': 'application/json; charset=utf-8'
        });

        response.end(JSON.stringify(artist));

    } catch (error) {
        console.error('Error fetching artist:', error);

        response.writeHead(500, {
            'Content-Type': 'application/json; charset=utf-8'
        });

        response.end(JSON.stringify({
            error: 'Internal server error'
        }));
    }
}