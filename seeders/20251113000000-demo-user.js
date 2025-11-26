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
        carrera: 'Ingeniería Informática',
        foto: 'https://example.com/alice.jpg'
      },
      {
        name: 'Bob',
        email: 'bob@example.com',
        password: 'password2',
        carrera: 'Arquitectura',
        foto: 'https://example.com/bob.jpg'
      },
      {
        name: 'Carlos',
        email: 'carlos@example.com',
        password: 'password3',
        carrera: 'Medicina',
        foto: 'https://example.com/carlos.jpg'
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    return queryInterface.bulkDelete('Users', {
      email: { [Sequelize.Op.in]: ['alice@example.com', 'bob@example.com', 'carlos@example.com'] }
    }, {});
  }
};
