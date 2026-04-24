const db = require("../config/db");

exports.getUsers = (req, res) => {
    db.query("SELECT * FROM users", (err, result) => {
        res.json(result);
    });
};

exports.getUserById = (req, res) => {
    db.query(
        "SELECT * FROM users WHERE id=?",
        [req.params.id],
        (err, result) => {
            res.json(result[0]);
        }
    );
};

exports.createUser = (req, res) => {
    const { nama, email } = req.body;

    db.query(
        "INSERT INTO users (nama,email) VALUES (?,?)",
        [nama, email],
        (err, result) => {
            if (err) {
                return res.status(400).json({
                    msg: "Email sudah digunakan"
                });
            }

            res.json({
                msg: "User berhasil ditambahkan"
            });
        }
    );
};

exports.deleteUser = (req, res) => {
    db.query(
        "DELETE FROM users WHERE id=?",
        [req.params.id],
        (err, result) => {
            res.json({
                msg: "User berhasil dihapus"
            });
        }
    );
};