const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class NutritionAssessment extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      NutritionAssessment.belongsTo(models.Facility, {
        foreignKey: "facility_id",
      });
      NutritionAssessment.belongsTo(models.Patient, {
        foreignKey: "patient_id",
      });
      NutritionAssessment.hasOne(models.Anthropometry, {
        foreignKey: "visit_id",
      });
      NutritionAssessment.hasOne(models.FeedingAssessment, {
        foreignKey: "visit_id",
      });
      NutritionAssessment.hasOne(models.MedicalIntervention, {
        foreignKey: "visit_id",
      });
      NutritionAssessment.hasOne(models.SamTreatment, {
        foreignKey: "visit_id",
      });
    }
  }
  NutritionAssessment.init(
    {
      facility_id: DataTypes.INTEGER,
      patient_id: DataTypes.INTEGER,
      date_of_visit: DataTypes.DATE,
      visit_type: DataTypes.ENUM("N", "R"),
      age_months: DataTypes.INTEGER,
      referred_to_support_group: DataTypes.BOOLEAN,
      reporting_officer_name: DataTypes.STRING,
      designation: DataTypes.STRING,
      signoff_date: DataTypes.DATE,
    },
    {
      sequelize,
      modelName: "NutritionAssessment",
    }
  );
  return NutritionAssessment;
};
