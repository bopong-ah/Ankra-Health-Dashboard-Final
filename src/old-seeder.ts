/**
 * OLD SEEDER - JSON Data Import (INCOMPLETE)
 * 
 * This seeder was designed to import existing health data from JSON files
 * located in public/dashboard-data/. It's incomplete and not fully functional.
 * 
 * Use seed.ts instead for generating sample data with Faker.js
 */

import { AppDataSource } from "./data-source"

import * as fs from 'fs'
import * as path from 'path'
import { User } from "./entity/User";
import { UserInfo } from "./entity/UserInfo";
import { UserBiometric } from "./entity/UserBiometric";
import { HealthScore } from "./entity/HealthScore";
import { UserQuestionnaire } from "./entity/UserQuestionnaire";
import { UserRecommendations } from "./entity/UserRecommendations";
import { RecommendationStep } from "./entity/RecommendationSteps";
import { HealthMetricsSummary } from "./entity/HealthMetricsSummary";

interface SeederStats {
  users: number;
  userInfo: number;
  biometrics: number;
  healthScores: number;
  recommendations: number;
  questionnaires: number;
  metricsSummary: number;
}

class DatabaseSeeder {
  private stats: SeederStats = {
    users: 0,
    userInfo: 0,
    biometrics: 0,
    healthScores: 0,
    recommendations: 0,
    questionnaires: 0,
    metricsSummary: 0
  };

  private dataPath = path.join(__dirname, '../public/dashboard-data');

  async seed() {
    try {
      await AppDataSource.initialize();
      console.log("Starting database seeding...\n");

      // Load all JSON data
      const data = this.loadAllData();

      // Seed in order of dependencies
      await this.seedUsers(data.users, data.userInfo);
      await this.seedUserBiometrics(data.userBiometrics);
      await this.seedHealthScores(data.healthScores);
      await this.seedQuestionnaires(data.questionnaires);
      await this.seedRecommendations(data.recommendations);
      await this.seedHealthMetricsSummary(data.healthMetrics);

      this.printSummary();
    } catch (error) {
      console.error("Seeding failed:", error);
      throw error;
    }
  }

  private loadAllData() {
    console.log("Loading JSON data files...");
    
    return {
      users: this.loadJson('users.json'),
      userInfo: this.loadJson('user_info.json'),
      userBiometrics: this.loadJson('user_biometrics.json'),
      healthScores: this.loadJson('user_health_score.json'),
      questionnaires: this.loadJson('user_questionnaire.json'),
      recommendations: this.loadJson('user_recommendations.json'),
      healthMetrics: this.loadJson('health-metrics.json')
    };
  }

  private loadJson(filename: string): any {
    const filepath = path.join(this.dataPath, filename);
    if (!fs.existsSync(filepath)) {
      console.warn(`File not found: ${filename}`);
      return null;
    }
    return JSON.parse(fs.readFileSync(filepath, 'utf8'));
  }

  private async seedUsers(usersData: any[], userInfoData: any[]) {
    if (!usersData || !userInfoData) {
      console.log("Skipping users - data not found");
      return;
    }

    console.log("Seeding users...");
    
    // Get existing user IDs to avoid duplicates
    const existingUsers = await AppDataSource.manager.find(User, {
      select: ['id', 'email']
    });
    const existingUserIds = new Set(existingUsers.map(u => u.id));
    const existingEmails = new Set(existingUsers.map(u => u.email));

    for (let i = 0; i < usersData.length && i < userInfoData.length; i++) {
      const userData = usersData[i];
      const infoData = userInfoData[i];
      
      // Skip if user already exists
      if (existingUserIds.has(userData.id) || existingEmails.has(userData.email)) {
        continue;
      }

      // Create User
      const user = new User();
      user.id = userData.id;
      user.email = userData.email;
      user.lastLogin = userData.lastlogin ? new Date(userData.lastlogin) : null;
      user.createdWhen = new Date(userData.createwhen || userData.createdwhen || Date.now());
      user.touchedWhen = new Date(userData.touchedwhen || Date.now());
      
      await AppDataSource.manager.save(user);
      this.stats.users++;

      // Create UserInfo
      const userInfo = new UserInfo();
      userInfo.userId = user.id;
      userInfo.firstName = infoData.first_name;
      userInfo.lastName = infoData.last_name;
      userInfo.dateOfBirth = new Date(infoData.date_of_birth);
      userInfo.race = infoData.race || null;
      userInfo.gender = infoData.gender || 'Prefer not to say';
      userInfo.ethnicity = infoData.ethnicity || 'Prefer not to say';
      userInfo.createdWhen = new Date(infoData.createdwhen || Date.now());
      userInfo.touchedWhen = new Date(infoData.touchedwhen || Date.now());
      
      await AppDataSource.manager.save(userInfo);
      this.stats.userInfo++;
    }
  }

  private async seedUserBiometrics(biometricsData: any[]) {
    if (!biometricsData) {
      console.log("Skipping biometrics - data not found");
      return;
    }

    console.log("Seeding user biometrics...");
    
    // Check for existing biometrics to avoid duplicates
    const existingCount = await AppDataSource.manager.count(UserBiometric);
    if (existingCount > 0) {
      console.log("   Biometrics already exist, skipping...");
      return;
    }

    for (const data of biometricsData) {
      const biometric = new UserBiometric();
      biometric.userId = data.user_guid || data.user_id;
      
      // Cholesterol metrics
      biometric.totalCholesterol = this.parseNumber(data.total_cholesterol);
      biometric.triglycerides = this.parseNumber(data.triglycerides);
      biometric.cholHdlRatio = this.parseNumber(data.chol_hdl_ratio);
      biometric.hdl = this.parseNumber(data.hdl);
      biometric.ldl = this.parseNumber(data.ldl);
      biometric.nonHdlCholesterol = this.parseNumber(data.non_hdl_cholesterol);
      
      // Blood cell counts
      biometric.wbc = this.parseNumber(data.wbc);
      biometric.rbc = this.parseNumber(data.rbc);
      biometric.hemoglobin = this.parseNumber(data.hemoglobin);
      biometric.hematocrit = this.parseNumber(data.hematocrit);
      biometric.plateletCount = this.parseNumber(data.platelet_count);
      
      // Metabolic markers
      biometric.glucose = this.parseNumber(data.glucose);
      biometric.hemoglobinA1c = this.parseNumber(data.hemoglobin_a1c);
      biometric.insulin = this.parseNumber(data.insulin);
      
      // Kidney function
      biometric.bun = this.parseNumber(data.bun);
      biometric.creatinine = this.parseNumber(data.creatinine);
      biometric.egfr = this.parseNumber(data.egfr);
      
      // Electrolytes
      biometric.sodium = this.parseNumber(data.sodium);
      biometric.potassium = this.parseNumber(data.potassium);
      biometric.chloride = this.parseNumber(data.chloride);
      
      // Liver function
      biometric.ast = this.parseNumber(data.ast);
      biometric.alt = this.parseNumber(data.alt);
      biometric.alkalinePhosphatase = this.parseNumber(data.alkaline_phosphatase);
      
      // Other markers
      biometric.vitaminD = this.parseNumber(data.vitamin_d);
      biometric.tsh = this.parseNumber(data.tsh);
      biometric.crp = this.parseNumber(data.crp);
      
      biometric.createdWhen = new Date(data.createdwhen || Date.now());
      biometric.touchedWhen = new Date(data.touchedwhen || Date.now());
      
      await AppDataSource.manager.save(biometric);
      this.stats.biometrics++;
    }
  }

  private async seedHealthScores(healthScoresData: any[]) {
    if (!healthScoresData) {
      console.log("Skipping health scores - data not found");
      return;
    }

    console.log("Seeding health scores...");
    
    const existingCount = await AppDataSource.manager.count(HealthScore);
    if (existingCount > 0) {
      console.log("   Health scores already exist, skipping...");
      return;
    }

    for (const data of healthScoresData) {
      const healthScore = new HealthScore();
      healthScore.userId = data.user_id;
      healthScore.documentId = data.document_id;
      healthScore.glucoseControl = this.parseNumber(data.glucose_control);
      healthScore.lipidProfile = this.parseNumber(data.lipid_profile);
      healthScore.bloodPressure = this.parseNumber(data.blood_pressure);
      healthScore.bodyComposition = this.parseNumber(data.body_composition);
      healthScore.lifestyleFactors = this.parseNumber(data.lifestyle_factors);
      healthScore.overallScore = this.parseNumber(data.overall_score) || 0;
      healthScore.assessmentSummary = data.assessment_summary;
      healthScore.ahs = this.parseNumber(data.ahs);
      healthScore.cbs = this.parseNumber(data.cbs);
      healthScore.lqs = this.parseNumber(data.lqs);
      healthScore.createdWhen = new Date(data.createdwhen || Date.now());
      healthScore.touchedWhen = new Date(data.touchedwhen || Date.now());
      
      await AppDataSource.manager.save(healthScore);
      this.stats.healthScores++;
    }
  }

  private async seedQuestionnaires(questionnairesData: any[]) {
    if (!questionnairesData) {
      console.log("Skipping questionnaires - data not found");
      return;
    }

    console.log("Seeding questionnaires...");
    
    const existingCount = await AppDataSource.manager.count(UserQuestionnaire);
    if (existingCount > 0) {
      console.log("   Questionnaires already exist, skipping...");
      return;
    }

    for (const data of questionnairesData) {
      const questionnaire = new UserQuestionnaire();
      questionnaire.userId = data.user_id;
      questionnaire.documentId = data.document_id;
      questionnaire.progress = data.progress || '0%';
      
      // Health assessment
      questionnaire.myHealth = data.my_health;
      questionnaire.healthNow = data.health_now;
      questionnaire.myPain = data.my_pain;
      questionnaire.physicalTiredness = data.physical_tiredness;
      
      // Activity
      questionnaire.walkMile = data.walk_mile;
      questionnaire.shortnessBreath = data.shortness_breath;
      questionnaire.walkDays = data.walk_days;
      questionnaire.moderateActivity = data.moderate_activity;
      questionnaire.sittingHours = data.sitting_hours;
      
      // Nutrition
      questionnaire.fruitVegServings = data.fruit_veg_servings;
      questionnaire.fastFood = data.fast_food;
      questionnaire.readLabels = data.read_labels;
      
      // Sleep
      questionnaire.sleepQuality = data.sleep_quality;
      questionnaire.sleepHours = data.sleep_hours;
      questionnaire.sleepTrouble = data.sleep_trouble;
      
      // Mental health
      questionnaire.stressLevel = data.stress_level;
      questionnaire.depression = data.depression;
      questionnaire.emotionalSupport = data.emotional_support;
      
      // Substance use
      questionnaire.smokingStatus = data.smoking_status;
      questionnaire.alcoholFrequency = data.alcohol_frequency;
      questionnaire.drugUse = data.drug_use;
      
      // Social determinants
      questionnaire.financialDifficulty = data.financial_difficulty;
      questionnaire.healthcareAccess = data.healthcare_access;
      questionnaire.transportationIssues = data.transportation_issues;
      
      // Medical history
      questionnaire.chronicIllnesses = data.chronic_illnesses;
      questionnaire.hospitalizationHistory = data.hospitalization_history;
      questionnaire.healthStory = data.health_story;
      
      questionnaire.createdWhen = new Date(data.createdwhen || Date.now());
      questionnaire.touchedWhen = new Date(data.touchedwhen || Date.now());
      
      await AppDataSource.manager.save(questionnaire);
      this.stats.questionnaires++;
    }
  }

  private async seedRecommendations(recommendationsData: any[]) {
    if (!recommendationsData) {
      console.log("Skipping recommendations - data not found");
      return;
    }

    console.log("Seeding recommendations...");
    
    const existingCount = await AppDataSource.manager.count(UserRecommendations);
    if (existingCount > 0) {
      console.log("   Recommendations already exist, skipping...");
      return;
    }

    for (const data of recommendationsData) {
      // Parse the denormalized recommendation structure
      for (let i = 1; i <= 6; i++) {
        if (!data[`status_${i}`]) continue;
        
        const recommendation = new UserRecommendations();
        recommendation.userId = data.user_id;
        recommendation.recommendationId = data.recommendation_id;
        recommendation.recNumber = data[`rec_number_${i}`];
        recommendation.title = data[`title_${i}`];
        recommendation.subtitle = data[`subtitle_${i}`];
        recommendation.priority = data[`priority_${i}`] || 'MEDIUM';
        recommendation.status = data[`status_${i}`] || 'Not Started';
        recommendation.timeframe = data[`timeframe_${i}`];
        recommendation.createdWhen = new Date(data.createdwhen || Date.now());
        recommendation.touchedWhen = new Date(data.touchedwhen || Date.now());
        
        // Save recommendation first
        await AppDataSource.manager.save(recommendation);
        this.stats.recommendations++;
        
        // Create recommendation steps
        const steps = [
          data[`step1_${i}`],
          data[`step2_${i}`],
          data[`step3_${i}`]
        ].filter(step => step);
        
        for (let stepNum = 0; stepNum < steps.length; stepNum++) {
          const step = new RecommendationStep();
          step.recommendationId = recommendation.id;
          step.stepNumber = stepNum + 1;
          step.description = steps[stepNum];
          
          await AppDataSource.manager.save(step);
        }
      }
    }
  }

  private async seedHealthMetricsSummary(healthMetricsData: any) {
    if (!healthMetricsData) {
      console.log("Skipping health metrics summary - data not found");
      return;
    }

    console.log("Seeding health metrics summary...");
    
    const existingCount = await AppDataSource.manager.count(HealthMetricsSummary);
    if (existingCount > 0) {
      console.log("   Health metrics summary already exists, skipping...");
      return;
    }

    const biometricTrends = healthMetricsData.biometricTrends;
    if (!biometricTrends) return;

    const calculatedDate = new Date();
    
    for (const metricType in biometricTrends) {
      const metric = biometricTrends[metricType];
      
      const summary = new HealthMetricsSummary();
      summary.metricType = metricType;
      summary.average = this.parseNumber(metric.average) || 0;
      summary.min = this.parseNumber(metric.min) || 0;
      summary.max = this.parseNumber(metric.max) || 0;
      summary.count = metric.count || 0;
      summary.calculatedDate = calculatedDate;
      summary.createdWhen = new Date();
      summary.touchedWhen = new Date();
      
      await AppDataSource.manager.save(summary);
      this.stats.metricsSummary++;
    }
  }

  private parseNumber(value: any): number | null {
    if (value === null || value === undefined || value === '') return null;
    const parsed = parseFloat(value);
    return isNaN(parsed) ? null : parsed;
  }

  private printSummary() {
    console.log("\nSeeding completed successfully!");
    console.log("Summary:");
    console.log(`   - Users: ${this.stats.users} added`);
    console.log(`   - User Info: ${this.stats.userInfo} added`);
    console.log(`   - Biometrics: ${this.stats.biometrics} added`);
    console.log(`   - Health Scores: ${this.stats.healthScores} added`);
    console.log(`   - Questionnaires: ${this.stats.questionnaires} added`);
    console.log(`   - Recommendations: ${this.stats.recommendations} added`);
    console.log(`   - Metrics Summary: ${this.stats.metricsSummary} added`);
  }
}

// Main execution
const seeder = new DatabaseSeeder();
seeder.seed()
  .then(() => {
    console.log("\nAll done!");
    process.exit(0);
  })
  .catch(error => {
    console.error("\nFatal error:", error);
    process.exit(1);
  });