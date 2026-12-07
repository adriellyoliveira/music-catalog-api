import db from './config/db.js';

try {
    const [result] = await db.query('SELECT 1 AS connection_test');

    console.log('Database connection successful!');
    console.log(result);

} catch (error) {
    console.error('Database connection failed:', error.message);

} finally {
    await db.end();
}