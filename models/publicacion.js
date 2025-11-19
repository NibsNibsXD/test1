"use strict";
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Publicacion extends Model {
    static associate(models) {
      // Una publicación pertenece a un usuario (autor)
      Publicacion.belongsTo(models.User, { foreignKey: 'userId', as: 'author' });
      // Una publicación puede tener muchos comentarios
      Publicacion.hasMany(models.Comentario, { foreignKey: 'publicacionId', as: 'comentarios' });
    }
  }
  Publicacion.init({
    title: DataTypes.STRING,
    content: DataTypes.TEXT,
    userId: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Publicacion',
  });
  return Publicacion;
};
