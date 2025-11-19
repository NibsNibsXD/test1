"use strict";

/**
 * Demo seeder para la tabla Users.
 * Nota: las contraseñas se insertan en texto plano aquí como ejemplo. En producción,
 * use hashing (bcrypt) o hooks del modelo para almacenar contraseñas seguras.
 */
module.exports = {
  async up(queryInterface, Sequelize) {
    return queryInterface.bulkInsert('Users', [
      {
        name: 'Alice',
        email: 'alice@example.com',
        password: 'password1',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Bob',
        email: 'bob@example.com',
        password: 'password2',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Carlos',
        email: 'carlos@example.com',
        password: 'password3',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    return queryInterface.bulkDelete('Users', {
      email: { [Sequelize.Op.in]: ['alice@example.com', 'bob@example.com', 'carlos@example.com'] }
    }, {});
  }
};
