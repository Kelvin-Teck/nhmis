const express = require("express");
const app = express();
const sequelize = require("./config/database");
const port = process.env.PORT || 3000;

const {
  Patient,
  NutritionAssessment,
  Anthropometry,
  FeedingAssessment,
  MedicalIntervention,
  SamTreatment,
  Facility,
} = require("./models");

app.get("/patients", async (req, res) => {
  try {
    const patients = await Patient.findAll({
      limit: 50, // Limit to 100 for performance by default, remove if you want ALL 1000
      include: [
        {
          model: NutritionAssessment,
          include: [
            { model: Facility },
            { model: Anthropometry },
            { model: FeedingAssessment },
            { model: MedicalIntervention },
            { model: SamTreatment },
          ],
        },
      ],
    });
    res.json(patients);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "An error occurred fetching patients" });
  }
});

app.get("/patients/:card_number", async (req, res) => {
  try {
    const patient = await Patient.findOne({
      where: { card_number: req.params.card_number },
      include: [
        {
          model: NutritionAssessment,
          include: [
            { model: Facility },
            { model: Anthropometry },
            { model: FeedingAssessment },
            { model: MedicalIntervention },
            { model: SamTreatment },
          ],
        },
      ],
    });

    if (!patient) {
      return res.status(404).json({ error: "Patient not found" });
    }

    res.json(patient);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "An error occurred fetching patient data" });
  }
});

app.listen(port, async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connected successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
  console.log(`Server is running on port ${port}`);
});
