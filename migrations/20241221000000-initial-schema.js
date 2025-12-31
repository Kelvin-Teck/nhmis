"use strict";
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("Facilities", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      state_name: { type: Sequelize.STRING },
      lga_name: { type: Sequelize.STRING },
      ward_name: { type: Sequelize.STRING },
      facility_name: { type: Sequelize.STRING },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE },
    });
    await queryInterface.createTable("Patients", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      card_number: {
        type: Sequelize.STRING,
        unique: true,
        allowNull: false,
      },
      full_name: { type: Sequelize.STRING },
      sex: { type: Sequelize.ENUM("M", "F") },
      date_of_birth: { type: Sequelize.DATEONLY },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE },
    });
    await queryInterface.createTable("NutritionAssessments", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      facility_id: {
        type: Sequelize.INTEGER,
        references: { model: "Facilities", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "SET NULL",
      },
      patient_id: {
        type: Sequelize.INTEGER,
        references: { model: "Patients", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      date_of_visit: { type: Sequelize.DATEONLY },
      visit_type: { type: Sequelize.ENUM("N", "R") },
      age_months: { type: Sequelize.INTEGER },
      referred_to_support_group: { type: Sequelize.BOOLEAN },
      reporting_officer_name: { type: Sequelize.STRING },
      designation: { type: Sequelize.STRING },
      signoff_date: { type: Sequelize.DATEONLY },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE },
    });
    await queryInterface.createTable("Anthropometries", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      visit_id: {
        type: Sequelize.INTEGER,
        references: { model: "NutritionAssessments", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      height_length_cm: { type: Sequelize.FLOAT },
      weight_kg: { type: Sequelize.FLOAT },
      bilateral_oedema: { type: Sequelize.ENUM("0", "+", "++", "+++") },
      muac_cm: { type: Sequelize.FLOAT },
      muac_color: { type: Sequelize.ENUM("Red", "Yellow", "Green") },
      growth_status: {
        type: Sequelize.ENUM("Growing Well", "Not Growing Well"),
      },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE },
    });
    await queryInterface.createTable("FeedingAssessments", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      visit_id: {
        type: Sequelize.INTEGER,
        references: { model: "NutritionAssessments", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      infant_feeding: {
        type: Sequelize.ENUM(
          "Exclusive BF",
          "BF + Water",
          "BF + with other foods",
          "Not B/F"
        ), // Usually for < 6 months
      },
      complementary_feeding: {
        type: Sequelize.ENUM(
          "Other foods only",
          "Not started CF",
          "BF + other foods"
        ), // Usually for > 6 months
      },
      counselled_on_maternal_nutrition: { type: Sequelize.BOOLEAN },
      counselled_on_exclusive_bf: { type: Sequelize.BOOLEAN },
      counselled_on_complementary_feeding: { type: Sequelize.BOOLEAN },
      counselled_on_wash: { type: Sequelize.BOOLEAN },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE },
    });
    await queryInterface.createTable("MedicalInterventions", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      visit_id: {
        type: Sequelize.INTEGER,
        references: { model: "NutritionAssessments", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      vitamin_a_given: { type: Sequelize.BOOLEAN },
      deworming_given: { type: Sequelize.BOOLEAN },
      mnp_given: { type: Sequelize.BOOLEAN },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE },
    });
    await queryInterface.createTable("SamTreatments", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      visit_id: {
        type: Sequelize.INTEGER,
        references: { model: "NutritionAssessments", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      referral_source: {
        type: Sequelize.ENUM(
          "Self",
          "HF not Providing OTP",
          "Community Volunteer/CHIPS"
        ),
      },
      admission_status: {
        type: Sequelize.ENUM(
          "Yes, admitted in HF (OTP)",
          "Yes, Transferred in from another OTP/SC",
          "No, Referred to SC",
          "No, does not meet OTP Admission Criteria"
        ),
      },
      outcome: {
        type: Sequelize.ENUM(
          "Recovered",
          "Defaulted",
          "Died",
          "Non-recovered",
          "Transferred out to another OTP/SC"
        ),
      },
      outcome_date: { type: Sequelize.DATEONLY },
      createdAt: { allowNull: false, type: Sequelize.DATE },
      updatedAt: { allowNull: false, type: Sequelize.DATE },
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("SamTreatments");
    await queryInterface.dropTable("MedicalInterventions");
    await queryInterface.dropTable("FeedingAssessments");
    await queryInterface.dropTable("Anthropometries");
    await queryInterface.dropTable("NutritionAssessments");
    await queryInterface.dropTable("Patients");
    await queryInterface.dropTable("Facilities");
  },
};
