"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Patient extends Model {
    static associate(models) {
      // define association here
      Patient.hasMany(models.NutritionAssessment, { foreignKey: "patient_id" });
    }
  }
  Patient.init(
    {
      card_number: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false,
      },
      full_name: DataTypes.STRING,
      sex: DataTypes.ENUM("M", "F"),
      date_of_birth: DataTypes.DATEONLY,
    },
    {
      sequelize,
      modelName: "Patient",
    }
  );
  return Patient;
};
