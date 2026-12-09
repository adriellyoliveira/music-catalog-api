import db from '../config/db.js';

export async function getAllArtists(country) {
    let query = `
    SELECT
        id,
        name,
        country,
        debut_year AS debutYear
    FROM artists
`;
    let params = [];

    if (country) {
        query += ' WHERE country = ?';
        params.push(country);
    }

    const [artists] = await db.execute(query, params);

    return artists;
}


export async function getArtistById(id) {
    const [artists] = await db.execute(
        `SELECT
        id,
        name,
        country,
        debut_year AS debutYear
    FROM artists
    WHERE id = ?`,
        [id]
    );

    return artists[0];
}


export async function createArtist(name, country, debutYear) {
    const [result] = await db.execute(
        'INSERT INTO artists (name, country, debut_year) VALUES (?, ?, ?)',
        [name, country ?? null, debutYear ?? null]
    );

    return result.insertId;
}


export async function updateArtist(id, name, country, debutYear) {
    const [result] = await db.execute(
        'UPDATE artists SET name = ?, country = ?, debut_year = ? WHERE id = ?',
        [name, country ?? null, debutYear ?? null, id]
    );

    return result.affectedRows;
}


export async function deleteArtist(id) {
    const [result] = await db.execute(
        'DELETE FROM artists WHERE id = ?',
        [id]
    );

    return result.affectedRows;
}