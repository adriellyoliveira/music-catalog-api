import {
    getAllAlbums,
    getAlbumById,
    createAlbum,
    updateAlbum,
    deleteAlbum
} from '../models/album-model.js';

import { getArtistById } from '../models/artist-model.js';

import { readBody, parseBody } from '../utils/body.js';


export async function listAlbums(request, response) {
    try {
        const albums = await getAllAlbums();

        response.writeHead(200, {
            'Content-Type': 'application/json; charset=utf-8'
        });

        response.end(JSON.stringify(albums));

    } catch (error) {
        console.error('Error listing albums:', error);

        response.writeHead(500, {
            'Content-Type': 'application/json; charset=utf-8'
        });

        response.end(JSON.stringify({
            error: 'Internal server error'
        }));
    }
}


export async function showAlbum(request, response, id) {
    try {
        const album = await getAlbumById(id);

        if (!album) {
            response.writeHead(404, {
                'Content-Type': 'application/json; charset=utf-8'
            });

            response.end(JSON.stringify({
                error: 'Album not found'
            }));

            return;
        }

        response.writeHead(200, {
            'Content-Type': 'application/json; charset=utf-8'
        });

        response.end(JSON.stringify(album));

    } catch (error) {
        console.error('Error showing album:', error);

        response.writeHead(500, {
            'Content-Type': 'application/json; charset=utf-8'
        });

        response.end(JSON.stringify({
            error: 'Internal server error'
        }));
    }
}


export async function storeAlbum(request, response) {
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

        if (
            !data.title ||
            typeof data.title !== 'string' ||
            !data.releaseDate ||
            typeof data.releaseDate !== 'string' ||
            !data.albumType ||
            typeof data.albumType !== 'string' ||
            !Number.isInteger(data.artistId) ||
            data.artistId <= 0
        ) {
            response.writeHead(400, {
                'Content-Type': 'application/json; charset=utf-8'
            });

            response.end(JSON.stringify({
                error: 'Invalid album data'
            }));

            return;
        }

        const artist = await getArtistById(data.artistId);

        if (!artist) {
            response.writeHead(404, {
                'Content-Type': 'application/json; charset=utf-8'
            });

            response.end(JSON.stringify({
                error: 'Artist not found'
            }));

            return;
        }

        const albumId = await createAlbum(
            data.title,
            data.releaseDate,
            data.albumType,
            data.artistId
        );

        const album = await getAlbumById(albumId);

        response.writeHead(201, {
            'Content-Type': 'application/json; charset=utf-8'
        });

        response.end(JSON.stringify(album));

    } catch (error) {
        console.error('Error creating album:', error);

        response.writeHead(500, {
            'Content-Type': 'application/json; charset=utf-8'
        });

        response.end(JSON.stringify({
            error: 'Internal server error'
        }));
    }
}


export async function editAlbum(request, response, id) {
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

        if (
            !data.title ||
            typeof data.title !== 'string' ||
            !data.releaseDate ||
            typeof data.releaseDate !== 'string' ||
            !data.albumType ||
            typeof data.albumType !== 'string' ||
            !Number.isInteger(data.artistId) ||
            data.artistId <= 0
        ) {
            response.writeHead(400, {
                'Content-Type': 'application/json; charset=utf-8'
            });

            response.end(JSON.stringify({
                error: 'Invalid album data'
            }));

            return;
        }

        const existingAlbum = await getAlbumById(id);

        if (!existingAlbum) {
            response.writeHead(404, {
                'Content-Type': 'application/json; charset=utf-8'
            });

            response.end(JSON.stringify({
                error: 'Album not found'
            }));

            return;
        }

        const artist = await getArtistById(data.artistId);

        if (!artist) {
            response.writeHead(404, {
                'Content-Type': 'application/json; charset=utf-8'
            });

            response.end(JSON.stringify({
                error: 'Artist not found'
            }));

            return;
        }

        await updateAlbum(
            id,
            data.title,
            data.releaseDate,
            data.albumType,
            data.artistId
        );

        const updatedAlbum = await getAlbumById(id);

        response.writeHead(200, {
            'Content-Type': 'application/json; charset=utf-8'
        });

        response.end(JSON.stringify(updatedAlbum));

    } catch (error) {
        console.error('Error updating album:', error);

        response.writeHead(500, {
            'Content-Type': 'application/json; charset=utf-8'
        });

        response.end(JSON.stringify({
            error: 'Internal server error'
        }));
    }
}


export async function removeAlbum(request, response, id) {
    try {
        const affectedRows = await deleteAlbum(id);

        if (affectedRows === 0) {
            response.writeHead(404, {
                'Content-Type': 'application/json; charset=utf-8'
            });

            response.end(JSON.stringify({
                error: 'Album not found'
            }));

            return;
        }

        response.writeHead(200, {
            'Content-Type': 'application/json; charset=utf-8'
        });

        response.end(JSON.stringify({
            message: 'Album deleted successfully'
        }));

    } catch (error) {
        console.error('Error deleting album:', error);

        response.writeHead(500, {
            'Content-Type': 'application/json; charset=utf-8'
        });

        response.end(JSON.stringify({
            error: 'Internal server error'
        }));
    }
}