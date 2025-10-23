import {pool } from "../config/db.js";
// crear usuario nuevo
export const createUser = async (name, email, hashedPassword) => {
    const [result] = await pool.query(
        "INSERT INTO users (name, email, password, rol) VALUES (?, ?, ?, ?)",
        [name, email, hashedPassword, "cliente"]
    
    );
    return result.insertId; //devolver el id del usuario nuevo
};
//BUSCAR USUARIO POR EMAIL PARA HACER LOGIN
export const findUserByEmail = async (email) => {
    const [rows] = await pool.query(
        "SELECT * FROM users WHERE email = ?", [email]
    );
    return rows[0]; //devuelvame un solo usuario, una sola posicion
};

