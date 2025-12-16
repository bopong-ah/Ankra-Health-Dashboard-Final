# Ankra Health Dashboards

A comprehensive health dashboard application showcasing various dashboard types and interactive components for health data visualization.

## Quick Start

**Ensure latest version of node.js is installed- or if you're reading this from the future and things are broken, version 24.11.1**


1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Generate sample data:**
   ```bash
   npm run seed
   ```

3. **Start the application:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Navigation Guide

Once the application is running, you can explore:

- **Dashboard Overview** - Main health metrics and summaries
- **User Profiles** - Individual user health information
- **Biometric Data** - Lab results and health measurements
- **Health Scores** - Calculated assessment scores
- **Questionnaires** - Health assessment responses
- **Recommendations** - Personalized health guidance
- **API Endpoints** - Available at `/api/*` for data access

## Tech Stack

- **Frontend**: Next.js with TypeScript
- **Database**: SQLite with TypeORM
- **Data Generation**: Faker.js for realistic sample data
- **Charts**: Chart.js and Recharts for visualizations

## Database Seeding

- **Primary Seeder**: `npm run seed` - Generates 100 users with realistic health data using Faker.js
- **Legacy Seeder**: `src/old-seeder.ts` - Incomplete JSON import seeder (for reference only)

## Project Structure

```
├── pages/              # Next.js pages and API routes
├── src/
│   ├── entity/         # TypeORM database entities
│   ├── seed.ts         # Main data seeder (Faker-based)
│   └── old-seeder.ts   # Legacy JSON seeder (incomplete)
└── public/
    └── dashboard-data/ # Sample JSON files (legacy)
```
