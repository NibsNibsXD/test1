"use strict";
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Evento extends Model {
    static associate(models) {
      // Evento creado por un usuario (organizador)
      Evento.belongsTo(models.User, { foreignKey: 'userId', as: 'organizador' });
      // Evento puede tener muchas asistencias
      Evento.hasMany(models.Asistencia, { foreignKey: 'eventoId', as: 'asistencias' });
    }
  }
  Evento.init({
    title: DataTypes.STRING,
    description: DataTypes.TEXT,
    date: DataTypes.DATE,
    location: DataTypes.STRING,
    userId: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Evento',
  });
  return Evento;
};
