'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Compound extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Compound.init({
    CompoundName: DataTypes.STRING,
    CompoundDescription: DataTypes.TEXT,
    strImageSource: DataTypes.TEXT,
    dateModified: DataTypes.DATE
  }, {
    sequelize,
    modelName: 'Compound',
    tableName: 'Compounds',
  });
  return Compound;
};