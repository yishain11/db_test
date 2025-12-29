import mysql from 'mysql2/promise';

export async function getConnection() {
    // Create the connection to database
    try {
        const connection = await mysql.createConnection({
            host: 'localhost',
            user: 'user',
            database: 'test',
            password: "root"
        });
        return connection
    } catch (error) {
        console.log(`error`, error);
        return false
    }
}

