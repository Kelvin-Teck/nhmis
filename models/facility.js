"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Facility extends Model {
    static associate(models) {
      // define association here
      Facility.hasMany(models.NutritionAssessment, {
        foreignKey: "facility_id",
      });
    }
  }
  Facility.init(
    {
      state_name: DataTypes.STRING,
      lga_name: DataTypes.STRING,
      ward_name: DataTypes.STRING,
      facility_name: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: "Facility",
    }
  );
  return Facility;
};
