var express = require('express');
var router = express.Router();
const { User } = require('../../models');
const bcrypt = require('bcryptjs');


const { Op } = require('sequelize');

/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         name:
 *           type: string
 *           example: "Juan Pérez"
 *         email:
 *           type: string
 *           example: "juan@example.com"
 *         password:
 *           type: string
 *           example: "hashed_password"
 *         carrera:
 *           type: string
 *           example: "Ingeniería Informática"
 *         foto:
 *           type: string
 *           example: "https://example.com/foto.jpg"
 */

/**
 * @swagger
 * tags:
 *   - name: Users
 *     description: Operaciones relacionadas con usuarios
 */

/**
 * @swagger
 * /users:
 *   post:
 *     summary: Crea un nuevo usuario
 *     tags:
 *       - Users
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: nombre de usuario
 *                 example: "María González"
 *               email:
 *                 type: string
 *                 description: email del usuario
 *                 example: "maria@example.com"
 *               password:
 *                 type: string
 *                 description: contraseña en texto plano (será hasheada)
 *                 example: "password123"
 *               carrera:
 *                 type: string
 *                 description: carrera del usuario
 *                 example: "Ingeniería Civil"
 *               foto:
 *                 type: string
 *                 description: foto del usuario (URL o base64)
 *                 example: "https://example.com/foto.jpg"
 *             required:
 *               - name
 *               - email
 *               - password
 *               - carrera
 *               - foto
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: "María González"
 *               email:
 *                 type: string
 *                 example: "maria@example.com"
 *               password:
 *                 type: string
 *                 example: "password123"
 *               carrera:
 *                 type: string
 *                 example: "Ingeniería Civil"
 *               foto:
 *                 type: string
 *                 example: "https://example.com/foto.jpg"
 *             required:
 *               - name
 *               - email
 *               - password
 *               - carrera
 *               - foto
 *     responses:
 *       '201':
 *         description: Usuario creado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                   example: 1
 *                 name:
 *                   type: string
 *                   example: "María González"
 *                 email:
 *                   type: string
 *                   example: "maria@example.com"
 *                 carrera:
 *                   type: string
 *                   example: "Ingeniería Civil"
 *                 foto:
 *                   type: string
 *                   example: "https://example.com/foto.jpg"
 *       '400':
 *         description: Faltan campos requeridos
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "name, email, password, carrera and foto are required"
 *       '409':
 *         description: El email ya está en uso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "email already in use"
 *       '500':
 *         description: Error interno del servidor
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Internal server error"
 */

/* POST create user - crea un nuevo usuario con contraseña hasheada */
router.post('/', async function (req, res, next) {
  try {
    const { name, email, password, carrera, foto } = req.body;
    if (!name || !email || !password || !carrera || !foto) {
      return res.status(400).json({ message: 'name, email, password, carrera and foto are required' });
    }

    // comprobar si ya existe el email
    const existing = await User.findOne({ where: { email } });
    if (existing) {
      return res.status(409).json({ message: 'email already in use' });
    }

    // hashear contraseña
    const hashed = await bcrypt.hash(password, 10);

    const user = await User.create({ name, email, password: hashed, carrera, foto });

    // devolver usuario sin password
    const userSafe = user.toJSON();
    delete userSafe.password;

    return res.status(201).json(userSafe);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
