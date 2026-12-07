USE music_catalog;

INSERT INTO artists (id, name, country, debut_year) VALUES
(1, 'Dreamcatcher', 'South Korea', 2017),
(2, 'Avril Lavigne', 'Canada', 2002),
(3, 'ENHYPEN', 'South Korea', 2020),
(4, 'TXT', 'South Korea', 2019),
(5, 'Fifth Harmony', 'United States', 2012),
(6, 'CORTIS', 'South Korea', 2025);

INSERT INTO albums (id, title, release_date, album_type, artist_id) VALUES
(1, 'Dystopia: The Tree of Language', '2020-02-18', 'album', 1),
(2, 'The Best Damn Thing', '2007-04-17', 'album', 2),
(3, 'DARK BLOOD', '2023-05-22', 'ep', 3),
(4, 'The Dream Chapter: MAGIC', '2019-10-21', 'album', 4),
(5, 'The Name Chapter: FREEFALL', '2023-10-13', 'album', 4),
(6, 'Reflection', '2015-02-03', 'album', 5),
(7, '7/27', '2016-05-27', 'album', 5),
(8, 'COLOR OUTSIDE THE LINES', '2025-09-08', 'ep', 6),
(9, 'Apocalypse: Save Us', '2022-04-12', 'album', 1),
(10, 'Let Go', '2002-06-04', 'album', 2),
(11, 'ROMANCE: UNTOLD', '2024-07-12', 'album', 3);

INSERT INTO songs (title, duration_seconds, track_number, album_id) VALUES
-- Dystopia: The Tree of Language (Dreamcatcher) - album_id 1
('Scream', 204, 2, 1),
('Tension', 191, 3, 1),
('Red Sun', 185, 4, 1),

-- The Best Damn Thing (Avril Lavigne) - album_id 2
('Girlfriend', 216, 1, 2),
('I Can Do Better', 195, 2, 2),
('The Best Damn Thing', 189, 4, 2),

-- DARK BLOOD (ENHYPEN) - album_id 3
('Fate', 187, 1, 3),
('Bite Me', 177, 2, 3),
('Sacrifice (Eat Me Up)', 174, 3, 3),

-- The Dream Chapter: MAGIC (TXT) - album_id 4
('New Rules', 175, 1, 4),
('9 and Three Quarters (Run Away)', 212, 2, 4),
('Roller Coaster', 214, 3, 4),

-- The Name Chapter: FREEFALL (TXT) - album_id 5
('Growing Pain', 200, 1, 5),
('Chasing That Feeling', 182, 2, 5),
('Back for More (TXT Ver.)', 162, 3, 5),

-- Reflection (Fifth Harmony) - album_id 6
('Top Down', 220, 1, 6),
('BO$$', 171, 2, 6),
('Sledgehammer', 230, 3, 6),

-- 7/27 (Fifth Harmony) - album_id 7
('That''s My Girl', 203, 1, 7),
('Work from Home', 214, 2, 7),
('The Life', 200, 3, 7),

-- COLOR OUTSIDE THE LINES (CORTIS) - album_id 8
('GO!', 170, 1, 8),
('What You Want', 194, 2, 8),
('FaSHioN', 174, 3, 8),

-- Apocalypse: Save us (Dreamcatcher) - album_id 9
('Intro : Save us', 61, 1, 9),
('Locked Inside A Door', 187, 2, 9),
('MAISON', 186, 3, 9),

-- Let Go (Avril Lavigne) - album_id 10
('Losing Grip', 233, 1, 10),
('Complicated', 244, 2, 10),
('Sk8er Boi', 204, 3, 10),

-- ROMANCE : UNTOLD (ENHYPEN) - album_id 11
('Moonstruck', 158, 1, 11),
('XO (Only If You Say Yes)', 188, 2, 11),
('Your Eyes Only', 140, 3, 11);


SELECT * FROM artists;
SELECT * FROM albums;
SELECT * FROM songs;

SELECT
    artists.name AS artist,
    albums.title AS album,
    songs.title AS song,
    songs.track_number
FROM songs
INNER JOIN albums
    ON songs.album_id = albums.id
INNER JOIN artists
    ON albums.artist_id = artists.id
ORDER BY artists.name, albums.id, songs.track_number;