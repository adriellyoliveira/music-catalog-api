import db from '../config/db.js';

export async function getAllArtists() {
    const [artists] = await db.query(
        'SELECT * FROM artists'
    );

    return artists;
}