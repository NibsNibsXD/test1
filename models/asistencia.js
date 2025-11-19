"use strict";
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Asistencia extends Model {
    static associate(models) {
      // Asistencia vincula un usuario y un evento
      Asistencia.belongsTo(models.User, { foreignKey: 'userId', as: 'usuario' });
      Asistencia.belongsTo(models.Evento, { foreignKey: 'eventoId', as: 'evento' });
    }
  }
  Asistencia.init({
    status: DataTypes.STRING, // e.g. 'attending', 'not_attending', 'maybe'
    userId: DataTypes.INTEGER,
    eventoId: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Asistencia',
  });
  return Asistencia;
};
