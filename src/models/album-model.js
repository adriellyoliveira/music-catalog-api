import db from '../config/db.js';

export async function getAllAlbums() {
    const [albums] = await db.execute(`
        SELECT
            albums.id,
            albums.title,
            albums.release_date AS releaseDate,
            albums.album_type AS albumType,
            albums.artist_id AS artistId,
            artists.name AS artistName
        FROM albums
        INNER JOIN artists
            ON albums.artist_id = artists.id
    `);

    return albums;
}


export async function getAlbumById(id) {
    const [albums] = await db.execute(`
        SELECT
            albums.id,
            albums.title,
            albums.release_date AS releaseDate,
            albums.album_type AS albumType,
            albums.artist_id AS artistId,
            artists.name AS artistName
        FROM albums
        INNER JOIN artists
            ON albums.artist_id = artists.id
        WHERE albums.id = ?
    `, [id]);

    return albums[0];
}


export async function createAlbum(title, releaseDate, albumType, artistId) {
    const [result] = await db.execute(
        'INSERT INTO albums (title, release_date, album_type, artist_id) VALUES (?, ?, ?, ?)',
        [title, releaseDate, albumType, artistId]
    );

    return result.insertId;
}


export async function updateAlbum(id, title, releaseDate, albumType, artistId) {
    const [result] = await db.execute(
        'UPDATE albums SET title = ?, release_date = ?, album_type = ?, artist_id = ? WHERE id = ?',
        [title, releaseDate, albumType, artistId, id]
    );

    return result.affectedRows;
}


export async function deleteAlbum(id) {
    const [result] = await db.execute(
        'DELETE FROM albums WHERE id = ?',
        [id]
    );

    return result.affectedRows;
}