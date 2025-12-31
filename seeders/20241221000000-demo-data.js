"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    // --- DATA GENERATORS ---
    const firstNames = [
      "Chioma",
      "Adebayo",
      "Zainab",
      "Emeka",
      "Funke",
      "Musa",
      "Ngozi",
      "Yakubu",
      "Amarachi",
      "Tunde",
      "Fatima",
      "Bolaji",
      "Kehinde",
      "Chinedu",
      "Aisha",
      "Oluwaseun",
      "Yusuf",
      "Blessing",
      "Samuel",
      "Mary",
      "Ifeoma",
      "Kabiru",
      "Hadiza",
      "Osas",
      "Efe",
      "Nneka",
      "Chibuzor",
      "Femi",
      "Bisi",
      "Dami",
    ];
    const lastNames = [
      "Balogun",
      "Okonkwo",
      "Danjuma",
      "Adeleke",
      "Obi",
      "Ibrahim",
      "Ojo",
      "Nwosu",
      "Abubakar",
      "Williams",
      "Okafor",
      "Suleiman",
      "Lawal",
      "Eze",
      "Mohammed",
      "Sowore",
      "Okeke",
      "Aliyu",
      "Umar",
      "Garba",
      "Dangote",
      "Adenuga",
      "Soludo",
      "Buhari",
      "Jonathan",
      "Awolowo",
      "Macaulay",
      "Azikiwe",
      "Bello",
      "Akintola",
    ];

    // 1. Initial 11 Specific Facilities
    const facilities = [
      {
        state_name: "Lagos",
        lga_name: "Ikeja",
        ward_name: "Alausa",
        facility_name: "General Hospital Ikeja",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        state_name: "Lagos",
        lga_name: "Ikeja",
        ward_name: "Alausa",
        facility_name: "General Hospital Ikeja",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        state_name: "Lagos",
        lga_name: "Surulere",
        ward_name: "Randle",
        facility_name: "Randle General Hospital",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        state_name: "Lagos",
        lga_name: "Lagos Island",
        ward_name: "Olowogbowo",
        facility_name: "Massey Street Children Hospital",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        state_name: "FCT",
        lga_name: "Abuja Municipal",
        ward_name: "Garki",
        facility_name: "Garki Hospital",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        state_name: "FCT",
        lga_name: "Abuja Municipal",
        ward_name: "Wuse",
        facility_name: "Wuse District Hospital",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        state_name: "Kano",
        lga_name: "Nassarawa",
        ward_name: "Giginyu",
        facility_name: "Murtala Muhammed Specialist Hospital",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        state_name: "Kano",
        lga_name: "Tarauni",
        ward_name: "Gyadi-Gyadi",
        facility_name: "Aminu Kano Teaching Hospital",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        state_name: "Rivers",
        lga_name: "Port Harcourt",
        ward_name: "Old GRA",
        facility_name: "Braithwaite Memorial Specialist Hospital",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        state_name: "Enugu",
        lga_name: "Enugu North",
        ward_name: "GRA",
        facility_name: "Park Lane General Hospital",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        state_name: "Oyo",
        lga_name: "Ibadan North",
        ward_name: "Total Garden",
        facility_name: "University College Hospital (UCH)",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    // Nigerian Context Data for Generating More
    const nigerianStates = [
      {
        state: "Lagos",
        lgas: [
          "Epe",
          "Badagry",
          "Ikorodu",
          "Alimosho",
          "Yaba",
          "Mushin",
          "Apapa",
        ],
      },
      { state: "FCT", lgas: ["Bwari", "Kuje", "Gwagwalada", "Kwali", "Abaji"] },
      {
        state: "Kano",
        lgas: ["Dala", "Fagge", "Gwale", "Kumbotso", "Ungogo", "Warawa"],
      },
      {
        state: "Kaduna",
        lgas: ["Kaduna North", "Kaduna South", "Chikun", "Kajuru", "Zaria"],
      },
      {
        state: "Rivers",
        lgas: ["Obio-Akpor", "Eleme", "Ikwerre", "Okrika", "Degema"],
      },
      {
        state: "Oyo",
        lgas: ["Ibadan SW", "Ibadan SE", "Ogbomosho", "Oyo East", "Ibarapa"],
      },
      {
        state: "Delta",
        lgas: ["Warri South", "Uvwie", "Sapele", "Ughelli", "Ethiope"],
      },
      {
        state: "Edo",
        lgas: ["Oredo", "Egor", "Ikpoba-Okha", "Uhunmwonde", "Esan West"],
      },
      {
        state: "Enugu",
        lgas: ["Nsukka", "Udi", "Nkanu East", "Enugu South", "Ezeagu"],
      },
      { state: "Borno", lgas: ["Maiduguri", "Jere", "Konduga", "Bama", "Biu"] },
    ];
    const wardSuffixes = [
      "Ward A",
      "Ward B",
      "Central Ward",
      "West Ward",
      "East Ward",
      "North Ward",
      "South Ward",
    ];
    const facilityTypes = [
      "Primary Health Centre",
      "General Hospital",
      "Federal Medical Centre",
      "Maternity Home",
      "Model PHC",
      "Community Clinic",
    ];

    function getRandom(arr) {
      return arr[Math.floor(Math.random() * arr.length)];
    }
    function getRandomInt(min, max) {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    }
    function getRandomDate(monthsBack) {
      const date = new Date();
      date.setMonth(date.getMonth() - monthsBack);
      date.setDate(date.getDate() - Math.floor(Math.random() * 28)); // Random day
      return date;
    }

    function getRandomFloat(min, max, decimals = 1) {
      const str = (Math.random() * (max - min) + min).toFixed(decimals);
      return parseFloat(str);
    }

    // 2. Generate 190 More Facilities (Total ~200)
    for (let i = 0; i < 190; i++) {
      const selectedState = getRandom(nigerianStates);
      const lga = getRandom(selectedState.lgas);
      const ward = `${lga} ${getRandom(wardSuffixes)}`;
      const type = getRandom(facilityTypes);
      const name = `${lga} ${type}`;

      facilities.push({
        state_name: selectedState.state,
        lga_name: lga,
        ward_name: ward,
        facility_name: name,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    }

    // Insert Facilities First
    await queryInterface.bulkInsert("Facilities", facilities);

    // Get Facility IDs (1 to 201)
    // Note: In MSSQL, if we deleted rows but didn't truncate/reset identity, IDs might jump.
    // But since we assume a fresh DB drop, IDs should be 1, 2, 3... 201.
    // Let's generate an array of IDs 1 to 201 to retain.
    const facilityIds = Array.from({ length: 201 }, (_, i) => i + 1);

    const patients = [];
    const visits = [];
    const anthros = [];
    const feedings = [];
    const meds = [];
    const sams = [];

    // 3. Generate 1000 Patients
    for (let i = 1; i <= 1000; i++) {
      const sex = Math.random() > 0.5 ? "M" : "F";
      const firstName = getRandom(firstNames);
      const lastName = getRandom(lastNames);
      const ageMonths = getRandomInt(1, 59);

      patients.push({
        card_number: `NHMIS-${getRandom([
          "KG",
          "LG",
          "RV",
          "KN",
          "FC",
          "KD",
          "OY",
          "ED",
          "DT",
        ])}-${1000 + i}`,
        full_name: `${firstName} ${lastName}`,
        sex: sex,
        date_of_birth: getRandomDate(ageMonths),
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      const isMalnourished = Math.random() > 0.8; // 20% chance of malnutrition
      const weight = isMalnourished
        ? getRandomFloat(5, 8.5, 1)
        : getRandomFloat(9, 15, 1);

      let muac, muacColor, oedema, growth;

      if (isMalnourished) {
        // Malnourished cases
        const severity = Math.random();
        if (severity > 0.6) {
          // Severe
          muac = getRandomFloat(9, 11.4, 1);
          muacColor = "Red";
          // Vary oedema severity
          const oedemaChance = Math.random();
          if (oedemaChance > 0.7) oedema = "+++";
          else if (oedemaChance > 0.4) oedema = "++";
          else oedema = "+";
          growth = "Not Growing Well";
        } else {
          // Moderate (simulated logic for variety, though schema might treat all as malnourished)
          muac = getRandomFloat(11.5, 12.4, 1); // Yellow range usually
          muacColor = "Yellow";
          oedema = Math.random() > 0.8 ? "+" : "0"; // Less likely to have oedema
          growth = "Not Growing Well";
        }
      } else {
        // Healthy
        muac = getRandomFloat(12.5, 16, 1);
        muacColor = "Green";
        oedema = "0";
        growth = Math.random() > 0.9 ? "Not Growing Well" : "Growing Well"; // Occasional growth issue even if not SAM
      }

      const assignedFacility = getRandom(facilityIds);

      visits.push({
        facility_id: assignedFacility,
        patient_id: i,
        date_of_visit: getRandomDate(getRandomInt(0, 3)),
        visit_type: Math.random() > 0.7 ? "R" : "N",
        age_months: ageMonths,
        referred_to_support_group: isMalnourished,
        reporting_officer_name: getRandom([
          "Nurse Joy",
          "Matron Gloria",
          "Dr. Taiwo",
          "CHEW Emmanuel",
          "Dr. Amina",
          "CHO Ibrahim",
          "Nurse Chidinma",
        ]),
        designation: getRandom([
          "Nutrition Officer",
          "Pediatrician",
          "Chief Matron",
          "Community Health Worker",
          "CHO",
        ]),
        signoff_date: new Date(),
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      anthros.push({
        visit_id: i,
        height_length_cm: getRandomFloat(60, 100, 1),
        weight_kg: weight,
        bilateral_oedema: oedema,
        muac_cm: muac,
        muac_color: muacColor,
        growth_status: growth,
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      feedings.push({
        visit_id: i,
        infant_feeding:
          ageMonths < 6
            ? getRandom([
                "Exclusive BF",
                "Exclusive BF", // Higher weight
                "BF + Water",
                "BF + with other foods",
                "Not B/F",
              ])
            : null,
        complementary_feeding:
          ageMonths >= 6
            ? getRandom([
                "Other foods only",
                "Not started CF",
                "BF + other foods",
                "BF + other foods", // Higher weight
              ])
            : null,
        counselled_on_maternal_nutrition: Math.random() > 0.3,
        counselled_on_exclusive_bf: ageMonths < 6 && Math.random() > 0.2,
        counselled_on_complementary_feeding:
          ageMonths >= 6 && Math.random() > 0.2,
        counselled_on_wash: Math.random() > 0.4,
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      meds.push({
        visit_id: i,
        vitamin_a_given: Math.random() > 0.3, // Not everyone gets it
        deworming_given: ageMonths >= 12 && Math.random() > 0.3,
        mnp_given: isMalnourished && Math.random() > 0.2,
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      if (isMalnourished) {
        sams.push({
          visit_id: i,
          referral_source: getRandom([
            "Community Volunteer/CHIPS",
            "Self",
            "HF not Providing OTP",
          ]),
          admission_status: getRandom([
            "Yes, admitted in HF (OTP)",
            "Yes, Transferred in from another OTP/SC",
            "No, Referred to SC",
          ]),
          outcome: getRandom([
            "Non-recovered",
            "Recovered",
            "Defaulted", // Note: Ensure enum matches model exactly
            "Transferred out to another OTP/SC",
          ]),
          outcome_date: null,
          createdAt: new Date(),
          updatedAt: new Date(),
        });
      }
    }

    await queryInterface.bulkInsert("Patients", patients);
    await queryInterface.bulkInsert("NutritionAssessments", visits);
    await queryInterface.bulkInsert("Anthropometries", anthros);
    await queryInterface.bulkInsert("FeedingAssessments", feedings);
    await queryInterface.bulkInsert("MedicalInterventions", meds);
    if (sams.length > 0) await queryInterface.bulkInsert("SamTreatments", sams);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("SamTreatments", null, {});
    await queryInterface.bulkDelete("MedicalInterventions", null, {});
    await queryInterface.bulkDelete("FeedingAssessments", null, {});
    await queryInterface.bulkDelete("Anthropometries", null, {});
    await queryInterface.bulkDelete("NutritionAssessments", null, {});
    await queryInterface.bulkDelete("Patients", null, {});
    await queryInterface.bulkDelete("Facilities", null, {});
  },
};
