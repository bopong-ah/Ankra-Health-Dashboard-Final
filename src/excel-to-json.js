#!/usr/bin/env node

const XLSX = require('xlsx');
const fs = require('fs');
const path = require('path');

/**
 * Excel to JSON Converter for Dashboard Development
 * Converts Ankra health Excel file to clean JSON files optimized for dashboards
 */

class ExcelToDashboardJSON {
  constructor(excelFilePath, outputDir = './dashboard-data') {
    this.excelFilePath = excelFilePath;
    this.outputDir = outputDir;
    
    // Ensure output directory exists
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
  }

  /**
   * Convert Excel file to dashboard-ready JSON files
   */
  async convert() {
    console.log('Converting Excel to Dashboard JSON...\n');

    // Read Excel file
    const workbook = XLSX.readFile(this.excelFilePath, {
      cellDates: true,
      cellNF: true,
      cellStyles: true
    });

    const convertedData = {};

    // Process each sheet
    for (const sheetName of workbook.SheetNames) {
      console.log(`Processing ${sheetName}...`);
      
      const cleanData = this.convertSheet(workbook, sheetName);
      convertedData[sheetName] = cleanData;

      // Save individual JSON file
      const fileName = `${sheetName.toLowerCase().replace('ankra_', '')}.json`;
      const filePath = path.join(this.outputDir, fileName);
      
      fs.writeFileSync(filePath, JSON.stringify(cleanData, null, 2));
      console.log(`Created ${fileName} (${cleanData.length} records)`);
    }

    // Create combined data file
    const combinedPath = path.join(this.outputDir, 'all-data.json');
    fs.writeFileSync(combinedPath, JSON.stringify(convertedData, null, 2));
    console.log(`Created all-data.json (combined file)`);

    // Create dashboard-optimized aggregations
    await this.createDashboardViews(convertedData);

    console.log('\nConversion complete!');
    console.log(`Files created in: ${this.outputDir}`);
    
    return convertedData;
  }

  /**
   * Convert a single sheet to clean JSON
   */
  convertSheet(workbook, sheetName) {
    const worksheet = workbook.Sheets[sheetName];
    const rawData = XLSX.utils.sheet_to_json(worksheet);

    return rawData.map(row => {
      const cleanRow = {};
      
      for (const [key, value] of Object.entries(row)) {
        // Clean field names (remove spaces, convert to camelCase)
        const cleanKey = key.toLowerCase().replace(/\s+/g, '_');
        
        // Handle different data types
        if (value instanceof Date) {
          cleanRow[cleanKey] = value.toISOString();
        } else if (typeof value === 'number') {
          // Round to 2 decimal places for display
          cleanRow[cleanKey] = Math.round(value * 100) / 100;
        } else if (typeof value === 'string') {
          cleanRow[cleanKey] = value.trim();
        } else if (value === null || value === undefined || value === '') {
          cleanRow[cleanKey] = null;
        } else {
          cleanRow[cleanKey] = value;
        }
      }
      
      return cleanRow;
    });
  }

  /**
   * Create dashboard-optimized views and aggregations
   */
  async createDashboardViews(data) {
    console.log('\nCreating dashboard views...');

    // User Overview Dashboard Data
    const userOverview = this.createUserOverview(data);
    fs.writeFileSync(
      path.join(this.outputDir, 'user-overview.json'),
      JSON.stringify(userOverview, null, 2)
    );
    console.log('Created user-overview.json');

    // Health Metrics Dashboard Data
    const healthMetrics = this.createHealthMetrics(data);
    fs.writeFileSync(
      path.join(this.outputDir, 'health-metrics.json'),
      JSON.stringify(healthMetrics, null, 2)
    );
    console.log('Created health-metrics.json');

    // Recommendations Dashboard Data
    const recommendations = this.createRecommendationView(data);
    fs.writeFileSync(
      path.join(this.outputDir, 'recommendations-summary.json'),
      JSON.stringify(recommendations, null, 2)
    );
    console.log('Created recommendations-summary.json');
  }

  /**
   * Create user overview for executive dashboard
   */
  createUserOverview(data) {
    const users = data.ankra_users || [];
    const userInfo = data.ankra_user_info || [];
    const healthScores = data.ankra_user_health_score || [];

    // Merge user data
    const userMap = new Map();
    
    users.forEach(user => {
      userMap.set(user.id, { ...user });
    });

    userInfo.forEach(info => {
      if (userMap.has(info.user_id)) {
        userMap.set(info.user_id, { ...userMap.get(info.user_id), ...info });
      }
    });

    // Add latest health scores
    healthScores.forEach(score => {
      if (userMap.has(score.user_id)) {
        const user = userMap.get(score.user_id);
        if (!user.latestHealthScore || new Date(score.createdwhen) > new Date(user.latestHealthScore.createdwhen)) {
          user.latestHealthScore = score;
        }
      }
    });

    return {
      totalUsers: users.length,
      userDemographics: this.calculateDemographics(Array.from(userMap.values())),
      healthScoreDistribution: this.calculateScoreDistribution(healthScores),
      userList: Array.from(userMap.values()).slice(0, 10) // Top 10 for preview
    };
  }

  /**
   * Create health metrics for clinical dashboard
   */
  createHealthMetrics(data) {
    const biometrics = data.ankra_user_biometrics || [];
    const questionnaires = data.ankra_user_questionnaire || [];

    return {
      biometricTrends: this.calculateBiometricTrends(biometrics),
      riskFactors: this.analyzeRiskFactors(questionnaires),
      labValueRanges: this.calculateLabRanges(biometrics),
      timeSeriesData: this.createTimeSeriesData(biometrics)
    };
  }

  /**
   * Create recommendations view
   */
  createRecommendationView(data) {
    const recommendations = data.ankra_user_recommendations || [];
    
    const normalized = [];
    
    recommendations.forEach(row => {
      // Normalize the denormalized recommendations structure
      for (let i = 1; i <= 9; i++) {
        const title = row[`title_${i}`];
        if (title && title.trim()) {
          normalized.push({
            userId: row.user_id,
            recommendationId: row.recommendation_id,
            recNumber: row[`rec_number_${i}`],
            title: title,
            subtitle: row[`subtitle_${i}`],
            priority: row[`priority_${i}`],
            timeframe: row[`timeframe_${i}`],
            status: row[`status_${i}`],
            steps: [
              row[`step1_${i}`],
              row[`step2_${i}`],
              row[`step3_${i}`]
            ].filter(step => step && step.trim())
          });
        }
      }
    });

    return {
      totalRecommendations: normalized.length,
      statusBreakdown: this.groupBy(normalized, 'status'),
      priorityBreakdown: this.groupBy(normalized, 'priority'),
      recommendations: normalized
    };
  }

  // Utility functions for aggregations
  calculateDemographics(users) {
    return {
      byGender: this.groupBy(users, 'gender'),
      byRace: this.groupBy(users, 'race'),
      byEthnicity: this.groupBy(users, 'ethnicity'),
      averageAge: this.calculateAverageAge(users)
    };
  }

  calculateScoreDistribution(scores) {
    const scoreRanges = { 'Low (0-25)': 0, 'Medium (26-50)': 0, 'High (51-75)': 0, 'Excellent (76-100)': 0 };
    
    scores.forEach(score => {
      const overall = score.overall_score || 0;
      if (overall <= 25) scoreRanges['Low (0-25)']++;
      else if (overall <= 50) scoreRanges['Medium (26-50)']++;
      else if (overall <= 75) scoreRanges['High (51-75)']++;
      else scoreRanges['Excellent (76-100)']++;
    });

    return scoreRanges;
  }

  calculateBiometricTrends(biometrics) {
    const keyMetrics = ['total_cholesterol', 'glucose', 'hemoglobin_a1c', 'blood_pressure'];
    const trends = {};

    keyMetrics.forEach(metric => {
      const values = biometrics
        .map(b => b[metric])
        .filter(v => v !== null && v !== undefined);
      
      if (values.length > 0) {
        trends[metric] = {
          average: values.reduce((a, b) => a + b, 0) / values.length,
          min: Math.min(...values),
          max: Math.max(...values),
          count: values.length
        };
      }
    });

    return trends;
  }

  analyzeRiskFactors(questionnaires) {
    const riskFactors = {};
    const riskFields = ['smoking_status', 'alcohol_frequency', 'stress_level', 'sleep_quality'];

    riskFields.forEach(field => {
      riskFactors[field] = this.groupBy(questionnaires, field);
    });

    return riskFactors;
  }

  calculateLabRanges(biometrics) {
    const labFields = ['total_cholesterol', 'hdl', 'ldl', 'glucose', 'hemoglobin_a1c'];
    const ranges = {};

    labFields.forEach(field => {
      const values = biometrics
        .map(b => b[field])
        .filter(v => v !== null && v !== undefined && !isNaN(v));

      if (values.length > 0) {
        ranges[field] = {
          min: Math.min(...values),
          max: Math.max(...values),
          avg: values.reduce((a, b) => a + b, 0) / values.length,
          median: this.calculateMedian(values)
        };
      }
    });

    return ranges;
  }

  createTimeSeriesData(biometrics) {
    // Group by user and create time series
    const userSeries = {};
    
    biometrics.forEach(record => {
      const userId = record.user_guid;
      if (!userSeries[userId]) userSeries[userId] = [];
      
      userSeries[userId].push({
        date: record.createdwhen,
        cholesterol: record.total_cholesterol,
        glucose: record.glucose,
        hemoglobin_a1c: record.hemoglobin_a1c
      });
    });

    // Sort by date for each user
    Object.values(userSeries).forEach(series => {
      series.sort((a, b) => new Date(a.date) - new Date(b.date));
    });

    return userSeries;
  }

  // Helper functions
  groupBy(array, key) {
    return array.reduce((groups, item) => {
      const value = item[key] || 'Unknown';
      groups[value] = (groups[value] || 0) + 1;
      return groups;
    }, {});
  }

  calculateAverageAge(users) {
    const ages = users
      .filter(user => user.date_of_birth)
      .map(user => {
        const birthYear = new Date(user.date_of_birth).getFullYear();
        return new Date().getFullYear() - birthYear;
      });

    return ages.length > 0 ? ages.reduce((a, b) => a + b, 0) / ages.length : 0;
  }

  calculateMedian(values) {
    const sorted = values.slice().sort((a, b) => a - b);
    const middle = Math.floor(sorted.length / 2);
    return sorted.length % 2 !== 0 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
  }
}

// CLI Usage
if (require.main === module) {
  const excelFile = process.argv[2] || './ankra_database1.xlsx';
  const outputDir = process.argv[3] || './dashboard-data';

  if (!fs.existsSync(excelFile)) {
    console.error(`Excel file not found: ${excelFile}`);
    console.log('Usage: node excel-to-json.js <excel-file> [output-directory]');
    process.exit(1);
  }

  const converter = new ExcelToDashboardJSON(excelFile, outputDir);
  converter.convert()
    .then(() => {
      console.log('\n Ready for dashboard development!');
      console.log('Import these files into your dashboard components:');
      console.log('   - user-overview.json (for executive dashboard)');
      console.log('   - health-metrics.json (for clinical dashboard)');
      console.log('   - recommendations-summary.json (for action items)');
    })
    .catch(error => {
      console.error('Conversion failed:', error);
      process.exit(1);
    });
}

module.exports = { ExcelToDashboardJSON };

/*
USAGE:
1. Install dependencies: npm install xlsx
2. Run converter: node excel-to-json.js ankra_database1.xlsx
3. Use generated JSON files in your dashboard components

GENERATED FILES:
- users.json - User authentication data
- user_biometrics.json - Lab values and medical data  
- user_health_score.json - Health scoring data
- user_info.json - Demographics
- user_questionnaire.json - Health questionnaire responses
- user_recommendations.json - Health recommendations
- user_score.json - Simple user scores
- user-overview.json - Dashboard-ready user summary
- health-metrics.json - Dashboard-ready health analytics
- recommendations-summary.json - Dashboard-ready recommendations
- all-data.json - Everything combined
*/