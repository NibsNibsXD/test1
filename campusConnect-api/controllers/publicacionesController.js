const { Publicacion, User } = require('../../models');

// Crear una nueva publicación
const createPublicacion = async (req, res, next) => {
  try {
    const { title, content, userId } = req.body;
    
    // Validar campos requeridos
    if (!title || !content || !userId) {
      return res.status(400).json({ message: 'title, content and userId are required' });
    }

    // Verificar que el usuario existe
    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Crear la publicación
    const publicacion = await Publicacion.create({ 
      title, 
      content, 
      userId 
    });

    return res.status(201).json(publicacion);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createPublicacion
};
