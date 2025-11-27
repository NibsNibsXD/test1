var express = require('express');
var router = express.Router();
const publicacionesController = require('../controllers/publicacionesController');

/**
 * @swagger
 * components:
 *   schemas:
 *     Publicacion:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         title:
 *           type: string
 *           example: "Mi primera publicación en CampusConnect"
 *         content:
 *           type: string
 *           example: "Este es el contenido de mi publicación donde comparto mis experiencias..."
 *         userId:
 *           type: integer
 *           example: 1
 *         createdAt:
 *           type: string
 *           format: date-time
 *           example: "2025-11-26T10:30:00.000Z"
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           example: "2025-11-26T10:30:00.000Z"
 */

/**
 * @swagger
 * tags:
 *   - name: Publicaciones
 *     description: Operaciones relacionadas con publicaciones
 */

/**
 * @swagger
 * /publicaciones:
 *   post:
 *     summary: Crea una nueva publicación
 *     tags:
 *       - Publicaciones
 *     requestBody:
 *       required: true
 *       content:
 *         application/x-www-form-urlencoded:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 description: Título de la publicación
 *                 example: "Evento de bienvenida"
 *               content:
 *                 type: string
 *                 description: Contenido de la publicación
 *                 example: "Los invitamos a participar en el evento de bienvenida..."
 *               userId:
 *                 type: integer
 *                 description: ID del usuario que crea la publicación
 *                 example: 1
 *             required:
 *               - title
 *               - content
 *               - userId
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: "Evento de bienvenida"
 *               content:
 *                 type: string
 *                 example: "Los invitamos a participar en el evento de bienvenida..."
 *               userId:
 *                 type: integer
 *                 example: 1
 *             required:
 *               - title
 *               - content
 *               - userId
 *     responses:
 *       '201':
 *         description: Publicación creada exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                   example: 1
 *                 title:
 *                   type: string
 *                   example: "Evento de bienvenida"
 *                 content:
 *                   type: string
 *                   example: "Los invitamos a participar en el evento de bienvenida..."
 *                 userId:
 *                   type: integer
 *                   example: 1
 *                 createdAt:
 *                   type: string
 *                   format: date-time
 *                   example: "2025-11-26T10:30:00.000Z"
 *                 updatedAt:
 *                   type: string
 *                   format: date-time
 *                   example: "2025-11-26T10:30:00.000Z"
 *       '400':
 *         description: Faltan campos requeridos
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "title, content and userId are required"
 *       '404':
 *         description: Usuario no encontrado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "User not found"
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

/* POST create publicacion - crea una nueva publicación */
router.post('/', publicacionesController.createPublicacion);

module.exports = router;
