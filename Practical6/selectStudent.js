const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'aimsrdb2'
});

connection.connect((err) => {
    if (err) throw err;
    console.log('Connected');

    connection.query("SELECT * FROM studentsnew", (err, result) => {
        if (err) throw err;
        console.log(result);
        connection.end();
    });
});
