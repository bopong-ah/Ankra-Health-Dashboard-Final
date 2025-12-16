import 'reflect-metadata';
import { faker } from '@faker-js/faker';
import { AppDataSource } from './data-source';
import { User } from './entity/User';
import { UserInfo } from './entity/UserInfo';
import { UserBiometric } from './entity/UserBiometric';
import { HealthScore } from './entity/HealthScore';
import { UserQuestionnaire } from './entity/UserQuestionnaire';
import { UserRecommendations } from './entity/UserRecommendations';
import { RecommendationStep } from './entity/RecommendationSteps';
import { HealthMetricsSummary } from './entity/HealthMetricsSummary';

class FakerSeeder {
  private readonly USER_COUNT = 100;

  async seed() {
    console.log('Starting Faker-based database seeding...');
    
    await AppDataSource.initialize();
    
    // Clear existing data
    await this.clearDatabase();
    
    // Seed data
    const users = await this.seedUsers();
    await this.seedUserInfo(users);
    await this.seedBiometrics(users);
    await this.seedHealthScores(users);
    await this.seedQuestionnaires(users);
    await this.seedRecommendations(users);
    await this.seedHealthMetricsSummary();
    
    console.log('Seeding completed successfully!');
  }

  private async clearDatabase() {
    console.log('Clearing existing data...');
    await AppDataSource.manager.query('DELETE FROM recommendation_steps');
    await AppDataSource.manager.query('DELETE FROM user_recommendations');
    await AppDataSource.manager.query('DELETE FROM user_questionnaires');
    await AppDataSource.manager.query('DELETE FROM health_scores');
    await AppDataSource.manager.query('DELETE FROM user_biometrics');
    await AppDataSource.manager.query('DELETE FROM health_metrics_summary');
    await AppDataSource.manager.query('DELETE FROM user_info');
    await AppDataSource.manager.query('DELETE FROM users');
  }

  private async seedUsers(): Promise<User[]> {
    console.log(`Creating ${this.USER_COUNT} users...`);
    const users: User[] = [];
    
    for (let i = 0; i < this.USER_COUNT; i++) {
      const user = new User();
      user.email = faker.internet.email();
      user.lastLogin = faker.date.recent({ days: 60 });
      user.createdWhen = faker.date.past({ years: 2 });
      user.touchedWhen = new Date();
      
      await AppDataSource.manager.save(user);
      users.push(user);
    }
    
    return users;
  }

  private async seedUserInfo(users: User[]) {
    console.log('Creating user info...');
    
    for (const user of users) {
      const userInfo = new UserInfo();
      userInfo.userId = user.id;
      userInfo.firstName = faker.person.firstName();
      userInfo.lastName = faker.person.lastName();
      userInfo.dateOfBirth = faker.date.birthdate({ min: 18, max: 75, mode: 'age' });
      userInfo.race = faker.helpers.arrayElement(['White', 'Black', 'Asian', 'Hispanic', 'Other', 'Prefer not to say']);
      userInfo.gender = faker.helpers.arrayElement(['Male', 'Female', 'Non-binary', 'Prefer not to say']);
      userInfo.ethnicity = faker.helpers.arrayElement(['Hispanic or Latino', 'Not Hispanic or Latino', 'Prefer not to say']);
      userInfo.createdWhen = user.createdWhen;
      userInfo.touchedWhen = new Date();
      
      await AppDataSource.manager.save(userInfo);
    }
  }

  private async seedBiometrics(users: User[]) {
    console.log('Creating biometric data...');
    
    for (const user of users) {
      // Create 1-3 biometric records per user
      const recordCount = faker.number.int({ min: 1, max: 3 });
      
      for (let i = 0; i < recordCount; i++) {
        const biometric = new UserBiometric();
        biometric.userId = user.id;
        
        // Reference ranges from your API
        const ranges = {
          totalCholesterol: { optimal: [150, 200], warning: [200, 240], concern: [240, 350] },
          triglycerides: { optimal: [50, 150], warning: [150, 200], concern: [200, 400] },
          hdl: { optimal: [40, 100], warning: [35, 40], concern: [20, 35] },
          ldl: { optimal: [70, 100], warning: [100, 130], concern: [130, 200] },
          tsh: { optimal: [0.5, 4.5], warning: [4.5, 10], concern: [10, 20] },
          glucose: { optimal: [70, 100], warning: [100, 126], concern: [126, 200] },
          hemoglobinA1c: { optimal: [4.0, 5.7], warning: [5.7, 6.4], concern: [6.4, 10] },
          vitaminD: { optimal: [30, 80], warning: [20, 30], concern: [10, 20] }
        };
        
        const generateValue = (metric: keyof typeof ranges) => {
          const range = ranges[metric];
          const category = faker.helpers.weightedArrayElement([
            { weight: 60, value: 'optimal' },
            { weight: 25, value: 'warning' },
            { weight: 15, value: 'concern' }
          ]);
          
          const [min, max] = range[category as keyof typeof range] as [number, number];
          return faker.number.float({ min, max, fractionDigits: metric === 'tsh' ? 2 : 1 });
        };
        
        // Use reference ranges for key metrics
        biometric.totalCholesterol = generateValue('totalCholesterol');
        biometric.triglycerides = generateValue('triglycerides');
        biometric.hdl = generateValue('hdl');
        biometric.ldl = generateValue('ldl');
        biometric.cholHdlRatio = biometric.totalCholesterol / biometric.hdl;
        biometric.nonHdlCholesterol = biometric.totalCholesterol - biometric.hdl;
        
        // Blood cell counts (normal ranges)
        biometric.wbc = faker.number.float({ min: 4.0, max: 11.0, fractionDigits: 1 });
        biometric.rbc = faker.number.float({ min: 4.2, max: 5.8, fractionDigits: 2 });
        biometric.hemoglobin = faker.number.float({ min: 12.0, max: 17.0, fractionDigits: 1 });
        biometric.hematocrit = faker.number.float({ min: 36, max: 50, fractionDigits: 1 });
        biometric.plateletCount = faker.number.float({ min: 150, max: 450, fractionDigits: 0 });
        
        // Metabolic markers using reference ranges
        biometric.glucose = generateValue('glucose');
        biometric.hemoglobinA1c = generateValue('hemoglobinA1c');
        biometric.insulin = faker.number.float({ min: 2, max: 25, fractionDigits: 1 });
        
        // Kidney function
        biometric.bun = faker.number.float({ min: 7, max: 25, fractionDigits: 0 });
        biometric.creatinine = faker.number.float({ min: 0.6, max: 1.5, fractionDigits: 2 });
        biometric.egfr = faker.number.float({ min: 60, max: 120, fractionDigits: 0 });
        
        // Electrolytes
        biometric.sodium = faker.number.float({ min: 135, max: 145, fractionDigits: 0 });
        biometric.potassium = faker.number.float({ min: 3.5, max: 5.0, fractionDigits: 1 });
        biometric.chloride = faker.number.float({ min: 96, max: 106, fractionDigits: 0 });
        
        // Liver function
        biometric.ast = faker.number.float({ min: 10, max: 50, fractionDigits: 0 });
        biometric.alt = faker.number.float({ min: 7, max: 45, fractionDigits: 0 });
        biometric.alkalinePhosphatase = faker.number.float({ min: 44, max: 147, fractionDigits: 0 });
        
        // Other markers using reference ranges
        biometric.vitaminD = generateValue('vitaminD');
        biometric.tsh = generateValue('tsh');
        biometric.crp = faker.number.float({ min: 0.1, max: 10.0, fractionDigits: 1 });
        
        biometric.createdWhen = faker.date.between({ from: user.createdWhen, to: new Date() });
        biometric.touchedWhen = new Date();
        
        await AppDataSource.manager.save(biometric);
      }
    }
  }

  private async seedHealthScores(users: User[]) {
    console.log('Creating health scores...');
    
    for (const user of users) {
      const healthScore = new HealthScore();
      healthScore.userId = user.id;
      healthScore.documentId = faker.string.alphanumeric(10);
      
      // Component scores (0-100)
      healthScore.glucoseControl = faker.number.int({ min: 40, max: 100 });
      healthScore.lipidProfile = faker.number.int({ min: 30, max: 100 });
      healthScore.bloodPressure = faker.number.int({ min: 35, max: 100 });
      healthScore.bodyComposition = faker.number.int({ min: 25, max: 100 });
      healthScore.lifestyleFactors = faker.number.int({ min: 20, max: 100 });
      
      // Calculate overall score as weighted average
      const scores = [
        healthScore.glucoseControl,
        healthScore.lipidProfile,
        healthScore.bloodPressure,
        healthScore.bodyComposition,
        healthScore.lifestyleFactors
      ];
      healthScore.overallScore = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
      
      healthScore.assessmentSummary = this.generateHealthSummary(healthScore.overallScore);
      healthScore.ahs = faker.number.int({ min: 50, max: 100 });
      healthScore.cbs = faker.number.int({ min: 40, max: 95 });
      healthScore.lqs = faker.number.int({ min: 30, max: 90 });
      
      healthScore.createdWhen = faker.date.between({ from: user.createdWhen, to: new Date() });
      healthScore.touchedWhen = new Date();
      
      await AppDataSource.manager.save(healthScore);
    }
  }

  private async seedQuestionnaires(users: User[]) {
    console.log('Creating questionnaires...');
    
    for (const user of users) {
      const questionnaire = new UserQuestionnaire();
      questionnaire.userId = user.id;
      questionnaire.documentId = faker.string.alphanumeric(10);
      questionnaire.progress = faker.helpers.arrayElement(['25%', '50%', '75%', '100%']);
      
      // Health assessment
      questionnaire.myHealth = faker.helpers.arrayElement(['Excellent', 'Very Good', 'Good', 'Fair', 'Poor']);
      questionnaire.healthNow = faker.helpers.arrayElement(['Much better', 'Somewhat better', 'About the same', 'Somewhat worse', 'Much worse']);
      questionnaire.myPain = faker.helpers.arrayElement(['None', 'Very mild', 'Mild', 'Moderate', 'Severe']);
      questionnaire.physicalTiredness = faker.helpers.arrayElement(['Not at all', 'A little bit', 'Moderately', 'Quite a bit', 'Extremely']);
      
      // Activity
      questionnaire.walkMile = faker.helpers.arrayElement(['Yes', 'No']);
      questionnaire.shortnessBreath = faker.helpers.arrayElement(['Yes', 'No']);
      questionnaire.walkDays = faker.number.int({ min: 0, max: 7 }).toString();
      questionnaire.moderateActivity = faker.helpers.arrayElement(['0 days', '1-2 days', '3-4 days', '5+ days']);
      questionnaire.sittingHours = faker.number.int({ min: 2, max: 12 }).toString();
      
      // Nutrition
      questionnaire.fruitVegServings = faker.number.int({ min: 0, max: 10 }).toString();
      questionnaire.fastFood = faker.number.int({ min: 0, max: 7 }).toString();
      questionnaire.readLabels = faker.helpers.arrayElement(['Always', 'Usually', 'Sometimes', 'Rarely', 'Never']);
      
      // Sleep
      questionnaire.sleepQuality = faker.helpers.arrayElement(['Very good', 'Fairly good', 'Fairly bad', 'Very bad']);
      questionnaire.sleepHours = faker.number.int({ min: 4, max: 10 }).toString();
      questionnaire.sleepTrouble = faker.helpers.arrayElement(['Yes', 'No']);
      
      // Mental health
      questionnaire.stressLevel = faker.helpers.arrayElement(['Low', 'Moderate', 'High', 'Very high']);
      questionnaire.depression = faker.helpers.arrayElement(['Not at all', 'Several days', 'More than half', 'Nearly every day']);
      questionnaire.emotionalSupport = faker.helpers.arrayElement(['Always', 'Usually', 'Sometimes', 'Rarely', 'Never']);
      
      // Substance use
      questionnaire.smokingStatus = faker.helpers.arrayElement(['Never smoked', 'Former smoker', 'Current smoker']);
      questionnaire.alcoholFrequency = faker.helpers.arrayElement(['Never', 'Monthly or less', '2-4 times a month', '2-3 times a week', '4+ times a week']);
      questionnaire.drugUse = faker.helpers.arrayElement(['Yes', 'No']);
      
      // Social determinants
      questionnaire.financialDifficulty = faker.helpers.arrayElement(['Yes', 'No']);
      questionnaire.healthcareAccess = faker.helpers.arrayElement(['Excellent', 'Good', 'Fair', 'Poor']);
      questionnaire.transportationIssues = faker.helpers.arrayElement(['Never', 'Rarely', 'Sometimes', 'Often']);
      
      // Medical history
      questionnaire.chronicIllnesses = faker.helpers.arrayElement(['None', 'Diabetes', 'Hypertension', 'Heart disease', 'Multiple conditions']);
      questionnaire.hospitalizationHistory = faker.helpers.arrayElement(['None in past year', '1 time', '2-3 times', '4+ times']);
      questionnaire.healthStory = faker.lorem.paragraph();
      
      questionnaire.createdWhen = faker.date.between({ from: user.createdWhen, to: new Date() });
      questionnaire.touchedWhen = new Date();
      
      await AppDataSource.manager.save(questionnaire);
    }
  }

  private async seedRecommendations(users: User[]) {
    console.log('Creating recommendations...');
    
    const recommendationTemplates = [
      { title: 'Improve Cholesterol Levels', subtitle: 'Focus on dietary changes and exercise', priority: 'HIGH' },
      { title: 'Blood Pressure Management', subtitle: 'Monitor and reduce sodium intake', priority: 'HIGH' },
      { title: 'Weight Management', subtitle: 'Achieve healthy BMI through lifestyle changes', priority: 'MEDIUM' },
      { title: 'Increase Physical Activity', subtitle: 'Add 30 minutes of exercise daily', priority: 'MEDIUM' },
      { title: 'Stress Reduction', subtitle: 'Practice mindfulness and relaxation techniques', priority: 'LOW' },
      { title: 'Sleep Hygiene', subtitle: 'Improve sleep quality and duration', priority: 'MEDIUM' },
    ];
    
    for (const user of users) {
      const recCount = faker.number.int({ min: 2, max: 5 });
      const selectedRecs = faker.helpers.arrayElements(recommendationTemplates, recCount);
      
      for (let i = 0; i < selectedRecs.length; i++) {
        const template = selectedRecs[i];
        const recommendation = new UserRecommendations();
        
        recommendation.userId = user.id;
        recommendation.recommendationId = faker.number.int({ min: 1000, max: 9999 });
        recommendation.recNumber = `REC-${faker.string.alphanumeric(6)}`;
        recommendation.title = template.title;
        recommendation.subtitle = template.subtitle;
        recommendation.priority = template.priority;
        recommendation.status = faker.helpers.arrayElement(['Not Started', 'In Progress', 'Completed', 'Paused']);
        recommendation.timeframe = faker.helpers.arrayElement(['1 week', '2 weeks', '1 month', '3 months']);
        recommendation.createdWhen = faker.date.between({ from: user.createdWhen, to: new Date() });
        recommendation.touchedWhen = new Date();
        
        await AppDataSource.manager.save(recommendation);
        
        // Create 2-4 steps per recommendation
        const stepCount = faker.number.int({ min: 2, max: 4 });
        for (let stepNum = 1; stepNum <= stepCount; stepNum++) {
          const step = new RecommendationStep();
          step.recommendationId = recommendation.id;
          step.stepNumber = stepNum;
          step.description = this.generateStepDescription(template.title, stepNum);
          
          await AppDataSource.manager.save(step);
        }
      }
    }
  }

  private async seedHealthMetricsSummary() {
    console.log('Creating health metrics summary...');
    
    const metrics = ['total_cholesterol', 'glucose', 'hemoglobin_a1c', 'blood_pressure', 'bmi'];
    
    for (const metricType of metrics) {
      const summary = new HealthMetricsSummary();
      summary.metricType = metricType;
      summary.average = faker.number.float({ min: 50, max: 200, fractionDigits: 1 });
      summary.min = faker.number.float({ min: 30, max: 80, fractionDigits: 1 });
      summary.max = faker.number.float({ min: 150, max: 300, fractionDigits: 1 });
      summary.count = this.USER_COUNT;
      summary.calculatedDate = new Date();
      summary.createdWhen = new Date();
      summary.touchedWhen = new Date();
      
      await AppDataSource.manager.save(summary);
    }
  }

  private generateHealthSummary(score: number): string {
    if (score >= 80) return 'Excellent health status with low risk factors';
    if (score >= 60) return 'Good health with some areas for improvement';
    if (score >= 40) return 'Moderate health risks requiring attention';
    return 'High health risks requiring immediate intervention';
  }

  private generateStepDescription(title: string, stepNum: number): string {
    const stepTemplates = {
      'Improve Cholesterol Levels': [
        'Reduce saturated fat intake to less than 7% of daily calories',
        'Add 30 minutes of cardio exercise 5 days per week',
        'Include omega-3 rich foods like salmon and walnuts',
        'Schedule follow-up lipid panel in 3 months'
      ],
      'Blood Pressure Management': [
        'Limit sodium intake to less than 2,300mg per day',
        'Monitor blood pressure daily and log readings',
        'Practice deep breathing exercises for 10 minutes daily',
        'Maintain healthy weight through diet and exercise'
      ],
      'Weight Management': [
        'Create a 500-calorie daily deficit through diet and exercise',
        'Track food intake using a nutrition app',
        'Incorporate strength training 2-3 times per week',
        'Set realistic weekly weight loss goals of 1-2 pounds'
      ]
    };
    
    const steps = stepTemplates[title as keyof typeof stepTemplates] || [
      'Follow healthcare provider recommendations',
      'Monitor progress regularly',
      'Make gradual lifestyle changes',
      'Schedule regular check-ups'
    ];
    
    return steps[stepNum - 1] || steps[0];
  }
}

// Execute seeding
const seeder = new FakerSeeder();
seeder.seed()
  .then(() => {
    console.log('Database seeding completed!');
    process.exit(0);
  })
  .catch(error => {
    console.error('Seeding failed:', error);
    process.exit(1);
  });