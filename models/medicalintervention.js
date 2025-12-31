"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class MedicalIntervention extends Model {
    static associate(models) {
      MedicalIntervention.belongsTo(models.NutritionAssessment, {
        foreignKey: "visit_id",
      });
    }
  }
  MedicalIntervention.init(
    {
      vitamin_a_given: DataTypes.BOOLEAN,
      deworming_given: DataTypes.BOOLEAN,
      mnp_given: DataTypes.BOOLEAN,
    },
    {
      sequelize,
      modelName: "MedicalIntervention",
    }
  );
  return MedicalIntervention;
};
