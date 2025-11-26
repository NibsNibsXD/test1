const { User } = require('../../models');
const bcrypt = require('bcryptjs');
const { Op } = require('sequelize');

async function list(req, res, next) {
  try {
    let { page = 1, limit = 20, q, sortBy = 'id', order = 'asc' } = req.query;

    page = parseInt(page, 10) || 1;
    limit = Math.min(parseInt(limit, 10) || 20, 100);
    const offset = (page - 1) * limit;

    // validar columnas permitidas para evitar inyección en order
    const allowedSort = ['id', 'name', 'email', 'carrera'];
    if (!allowedSort.includes(sortBy)) sortBy = 'id';
    order = (order || 'asc').toUpperCase() === 'DESC' ? 'DESC' : 'ASC';

    const where = {};
    if (q) {
      const term = `%${q}%`;
      where[Op.or] = [
        { name: { [Op.iLike]: term } },
        { email: { [Op.iLike]: term } }
      ];
    }

    const { count, rows } = await User.findAndCountAll({
      where,
      attributes: { exclude: ['password'] },
      limit,
      offset,
      order: [[sortBy, order]]
    });

    const pages = Math.ceil(count / limit) || 1;
    res.json({
      data: rows,
      meta: {
        total: count,
        page,
        limit,
        pages
      }
    });
  } catch (err) {
    next(err);
  }
}

async function create(req, res, next) {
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
}

module.exports = {
  list,
  create
};
