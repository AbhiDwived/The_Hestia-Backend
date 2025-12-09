const mysql = require('mysql2/promise');
const fs = require('fs');

async function setupDatabase() {
    const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: '',
        multipleStatements: true
    });

    const sql = fs.readFileSync('./database/schema.sql', 'utf8');
    await connection.query(sql);
    console.log('Database created successfully!');
    await connection.end();
}

setupDatabase().catch(console.error);
