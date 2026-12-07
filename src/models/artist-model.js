import db from '../config/db.js';

export async function getAllArtists(country) {
    let query = 'SELECT * FROM artists';
    let params = [];

    if (country) {
        query += ' WHERE country = ?';
        params.push(country);
    }

    const [artists] = await db.query(query, params);

    return artists;
}

export async function getArtistById(id) {
    const [artists] = await db.query(
        'SELECT * FROM artists WHERE id = ?',
        [id]
    );

    return artists[0];
}