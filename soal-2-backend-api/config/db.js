const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "ttg_test"
});

db.connect((err) => {
    if (err) {
        console.log("Database gagal connect");
    } else {
        console.log("MySQL Connected");
    }
});

module.exports = db;