var express = require('express');
var router = express.Router();
const { User } = require('../../models');

/* GET users listing (GetAllUsers) - devuelve todos los usuarios sin la contraseña */
router.get('/', async function(req, res, next) {
  try {
    const users = await User.findAll({ attributes: { exclude: ['password'] } });
    res.json(users);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
