import { Request, Response } from 'express';
import { pool } from '../config/database';
import jwt from 'jsonwebtoken';

export const login = async (req: Request, res: Response): Promise<void> => {
  try {

    const { email, password } = req.body;

    console.log("BODY:", req.body);

    const resultado = await pool.query(
      `SELECT * FROM usuarios WHERE email = $1`,
      [email.trim()]
    );

    console.log("USUARIO:", resultado.rows);

    if (resultado.rows.length === 0) {
      res.status(401).json({ mensaje: 'Usuario no existe' });
      return;
    }

    const user = resultado.rows[0];

    if (user.password !== password) {
      res.status(401).json({ mensaje: 'Contraseña incorrecta' });
      return;
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        rol: user.id_rol
      },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '8h' }
    );

    res.json({
      token,
      email: user.email,
      nombre: user.nombre
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error en login' });
  }
};