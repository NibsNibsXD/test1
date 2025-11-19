"use strict";
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Comentario extends Model {
    static associate(models) {
      // Un comentario pertenece a un usuario
      Comentario.belongsTo(models.User, { foreignKey: 'userId', as: 'autor' });
      // Un comentario pertenece a una publicación
      Comentario.belongsTo(models.Publicacion, { foreignKey: 'publicacionId', as: 'publicacion' });
    }
  }
  Comentario.init({
    content: DataTypes.TEXT,
    userId: DataTypes.INTEGER,
    publicacionId: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Comentario',
  });
  return Comentario;
};
