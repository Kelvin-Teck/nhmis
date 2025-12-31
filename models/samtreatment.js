"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class SamTreatment extends Model {
    static associate(models) {
      SamTreatment.belongsTo(models.NutritionAssessment, {
        foreignKey: "visit_id",
      });
    }
  }
  SamTreatment.init(
    {
      referral_source: DataTypes.ENUM(
        "Self",
        "HF not Providing OTP",
        "Community Volunteer/CHIPS"
      ),
      admission_status: DataTypes.ENUM(
        "Yes, admitted in HF (OTP)",
        "Yes, Transferred in from another OTP/SC",
        "No, Referred to SC",
        "No, does not meet OTP Admission Criteria"
      ),
      outcome: DataTypes.ENUM(
        "Recovered",
        "Defaulted",
        "Died",
        "Non-recovered",
        "Transferred out to another OTP/SC"
      ),
      outcome_date: DataTypes.DATEONLY,
    },
    {
      sequelize,
      modelName: "SamTreatment",
    }
  );
  return SamTreatment;
};
