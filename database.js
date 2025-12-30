const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root', // your MySQL password
    database: 'gymdb'
});

connection.connect((err) => {
    if(err) throw err;
    console.log('MySQL Connected...');
});

module.exports = connection;
