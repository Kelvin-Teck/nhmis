# NHMIS Project (National Health Management Information System)

## Project Overview

This project is a web-based Health Management Information System designed to track patient nutrition assessments, anthropometry, and medical interventions. It is built using Node.js, Express, and Sequelize ORM with an MSSQL database, specifically tailored for a Nigerian context.

## Key Features

- **Facility Management**: Tracks over 200 healthcare facilities across varying states (Lagos, Kano, FCT, etc.) and types (PHC, General Hospital, etc.).
- **Patient Registration**: Manages patient demographics including `card_number` (NHMIS-XX-XXXX format), sex, and date of birth.
- **Nutrition Assessment**:
  - **Anthropometry**: Height, Weight, MUAC, and Oedema checking (0, +, ++, +++).
  - **Feeding Assessment**: Infant and young child feeding practices (IYCF).
  - **Medical Interventions**: Vitamin A, Deworming, and Micronutrient Powder (MNP) distribution.
  - **SAM Treatment**: Management of Severe Acute Malnutrition cases with outcome tracking.

## Technology Stack

- **Backend**: Node.js, Express.js
- **Database**: Microsoft SQL Server (MSSQL)
- **ORM**: Sequelize
- **Environment**: Windows

## Setup & Installation

1.  **Prerequisites**:

    - Node.js (v18+)
    - Microsoft SQL Server
    - SSMS (SQL Server Management Studio)

2.  **Installation**:

    ```bash
    npm install
    ```

3.  **Database Configuration**:

    - Update `.env` file with your database credentials:
      ```env
      DB_USERNAME=your_username
      DB_PASSWORD=your_password
      DB_NAME=nhmis
      DB_HOST=127.0.0.1
      DB_DIALECT=mssql
      ```

4.  **Run Migrations & Seeders**:
    This project uses an automated script to set up the database.
    ```bash
    npm run dev
    ```
    _This command will create the database, run migrations, and seed it with 1000 demo records._

## Database Schema

The database consists of the following related tables:

- `Facilities`: Healthcare centers.
- `Patients`: Individual patient records.
- `NutritionAssessments`: Visits linking patients to facilities.
- `Anthropometries`: Measurement data (linked to visits).
- `FeedingAssessments`: Feeding practice data.
- `MedicalInterventions`: Supplements and treatments.
- `SamTreatments`: Special care for malnourished patients.

## Submission Details

- **SQL Export**: A full export of the database (Schema + Data) is available in `nhmis_complete.sql`.
- **Randomization**: The seeded data includes realistic distributions for malnutrition rates (~20%), differing oedema severities (0 to +++), and varied feeding practices based on age.
