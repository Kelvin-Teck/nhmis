const {
  Patient,
  NutritionAssessment,
  Facility,
  Anthropometry,
  FeedingAssessment,
  MedicalIntervention,
  SamTreatment,
} = require("../models");

async function verify() {
  try {
    const patientCount = await Patient.count();
    const visitCount = await NutritionAssessment.count();
    const facilityCount = await Facility.count();
    const anthroCount = await Anthropometry.count();

    console.log("--- Database Verification Report ---");
    console.log(`✅ Facilities: ${facilityCount}`);
    console.log(`✅ Patients:   ${patientCount}`);
    console.log(`✅ Visits:     ${visitCount}`);
    console.log(`✅ Anthropometry Records: ${anthroCount}`);
    console.log("------------------------------------");

    if (patientCount === 1000 && visitCount === 1000) {
      console.log(
        "🎉 SUCCESS: Database has exactly 1,000 records as requested!"
      );
    } else {
      console.error(
        "⚠️  WARNING: Record counts do not match the expected 1,000."
      );
    }
  } catch (error) {
    console.error("❌ Error executing verification:", error);
  }
}

verify();
