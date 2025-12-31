"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class FeedingAssessment extends Model {
    static associate(models) {
      FeedingAssessment.belongsTo(models.NutritionAssessment, {
        foreignKey: "visit_id",
      });
    }
  }
  FeedingAssessment.init(
    {
      infant_feeding: DataTypes.ENUM(
        "Exclusive BF",
        "BF + Water",
        "BF + with other foods",
        "Not B/F"
      ),
      complementary_feeding: DataTypes.ENUM(
        "Other foods only",
        "Not started CF",
        "BF + other foods"
      ),
      counselled_on_maternal_nutrition: DataTypes.BOOLEAN,
      counselled_on_exclusive_bf: DataTypes.BOOLEAN,
      counselled_on_complementary_feeding: DataTypes.BOOLEAN,
      counselled_on_wash: DataTypes.BOOLEAN,
    },
    {
      sequelize,
      modelName: "FeedingAssessment",
    }
  );
  return FeedingAssessment;
};
