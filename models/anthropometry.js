"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Anthropometry extends Model {
    static associate(models) {
      // define association here
      Anthropometry.belongsTo(models.NutritionAssessment, {
        foreignKey: "visit_id",
      });
    }
  }
  Anthropometry.init(
    {
      height_length_cm: DataTypes.FLOAT,
      weight_kg: DataTypes.FLOAT,
      bilateral_oedema: DataTypes.ENUM("0", "+", "++", "+++"),
      muac_cm: DataTypes.FLOAT,
      muac_color: DataTypes.ENUM("Red", "Yellow", "Green"),
      growth_status: DataTypes.ENUM("Growing Well", "Not Growing Well"),
    },
    {
      sequelize,
      modelName: "Anthropometry",
    }
  );
  return Anthropometry;
};
