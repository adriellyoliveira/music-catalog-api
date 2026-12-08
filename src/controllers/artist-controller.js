import {
    getAllArtists,
    getArtistById,
    createArtist,
    updateArtist,
    deleteArtist
} from '../models/artist-model.js';

import { readBody, parseBody } from '../utils/body.js';
import { validateArtist } from '../validators/artist-validator.js';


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


export async function storeArtist(request, response) {
    try {
        const body = await readBody(request);
        const data = parseBody(body);

        if (!data) {
            response.writeHead(400, {
                'Content-Type': 'application/json; charset=utf-8'
            });

            response.end(JSON.stringify({
                error: 'Invalid JSON body'
            }));

            return;
        }

        const { name, country, debutYear } = data;

        const errors = validateArtist({ name, country, debutYear });

        if (errors.length > 0) {
            response.writeHead(400, {
                'Content-Type': 'application/json; charset=utf-8'
            });

            response.end(JSON.stringify({
                errors
            }));

            return;
        }

        const id = await createArtist(name, country, debutYear);
        const artist = await getArtistById(id);

        response.writeHead(201, {
            'Content-Type': 'application/json; charset=utf-8'
        });

        response.end(JSON.stringify(artist));

    } catch (error) {
        console.error('Error creating artist:', error);

        response.writeHead(500, {
            'Content-Type': 'application/json; charset=utf-8'
        });

        response.end(JSON.stringify({
            error: 'Internal server error'
        }));
    }
}


export async function editArtist(request, response, id) {
    try {
        const body = await readBody(request);
        const data = parseBody(body);

        if (!data) {
            response.writeHead(400, {
                'Content-Type': 'application/json; charset=utf-8'
            });

            response.end(JSON.stringify({
                error: 'Invalid JSON body'
            }));

            return;
        }

        const { name, country, debutYear } = data;

        const errors = validateArtist({ name, country, debutYear });

        if (errors.length > 0) {
            response.writeHead(400, {
                'Content-Type': 'application/json; charset=utf-8'
            });

            response.end(JSON.stringify({
                errors
            }));

            return;
        }

        const affectedRows = await updateArtist(
            id,
            name,
            country,
            debutYear
        );

        if (affectedRows === 0) {
            response.writeHead(404, {
                'Content-Type': 'application/json; charset=utf-8'
            });

            response.end(JSON.stringify({
                error: 'Artist not found'
            }));

            return;
        }

        const artist = await getArtistById(id);

        response.writeHead(200, {
            'Content-Type': 'application/json; charset=utf-8'
        });

        response.end(JSON.stringify(artist));

    } catch (error) {
        console.error('Error updating artist:', error);

        response.writeHead(500, {
            'Content-Type': 'application/json; charset=utf-8'
        });

        response.end(JSON.stringify({
            error: 'Internal server error'
        }));
    }
}


export async function removeArtist(request, response, id) {
    try {
        const affectedRows = await deleteArtist(id);

        if (affectedRows === 0) {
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

        response.end(JSON.stringify({
            message: 'Artist deleted successfully'
        }));

    } catch (error) {
        console.error('Error deleting artist:', error);

        response.writeHead(500, {
            'Content-Type': 'application/json; charset=utf-8'
        });

        response.end(JSON.stringify({
            error: 'Internal server error'
        }));
    }
}