import type { NextApiRequest, NextApiResponse } from 'next';
import { AppDataSource } from '../../../data-source';
import { User } from '../../../entity/User';
import { HealthScore } from '../../../entity/HealthScore';
import { UserRecommendations } from '../../../entity/UserRecommendations';

async function initializeDataSource() {
  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }
}

function getRiskLevel(healthScore: number): 'Low' | 'Medium' | 'High' {
  if (healthScore >= 75) return 'Low';
  if (healthScore >= 50) return 'Medium';
  return 'High';
}

function calculateEngagement(user: User): number {
  let engagementScore = 0;
  const now = new Date();
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
  
  // Base login engagement (40% weight)
  if (user.lastLogin) {
    const daysSinceLogin = Math.floor((now.getTime() - user.lastLogin.getTime()) / (1000 * 60 * 60 * 24));
    if (daysSinceLogin <= 1) engagementScore += 40;
    else if (daysSinceLogin <= 7) engagementScore += 30;
    else if (daysSinceLogin <= 30) engagementScore += 15;
  }
  
  // Lab upload engagement (25% weight)
  const recentBiometrics = user.biometrics?.filter(b => 
    new Date(b.createdWhen) >= thirtyDaysAgo
  ) || [];
  if (recentBiometrics.length > 0) engagementScore += 25;
  
  // Recommendation completion engagement (25% weight)
  const completedRecs = user.recommendations?.filter(r => 
    r.status === 'Completed' && new Date(r.createdWhen) >= thirtyDaysAgo
  ) || [];
  if (completedRecs.length > 0) engagementScore += 15;
  if (completedRecs.length >= 3) engagementScore += 10; // Bonus for multiple completions
  
  // Active participation engagement (10% weight)
  const activeRecs = user.recommendations?.filter(r => r.status === 'In Progress') || [];
  if (activeRecs.length > 0) engagementScore += 10;
  
  return Math.min(engagementScore, 100);
}

const GET = async (req: NextApiRequest, res: NextApiResponse) => {
  try {
    await initializeDataSource();
    
    const { view = 'risk' } = req.query;
    
    const userRepository = AppDataSource.getRepository(User);
    const users = await userRepository.find({
      relations: ['healthScores', 'recommendations', 'biometrics']
    });
    
    const employeeData = users.map(user => {
      const latestHealthScore = user.healthScores?.sort((a, b) => 
        new Date(b.createdWhen).getTime() - new Date(a.createdWhen).getTime()
      )[0];
      
      const healthScore = latestHealthScore?.overallScore || 0;
      const riskLevel = getRiskLevel(healthScore);
      const engagement = calculateEngagement(user);
      const activeRecs = user.recommendations?.filter(r => r.status === 'In Progress').length || 0;
      
      return { healthScore, riskLevel, engagement, activeRecs };
    });

    let groups: any[] = [];

    if (view === 'risk') {
      const riskGroups = {
        'Low': employeeData.filter(emp => emp.riskLevel === 'Low'),
        'Medium': employeeData.filter(emp => emp.riskLevel === 'Medium'),
        'High': employeeData.filter(emp => emp.riskLevel === 'High')
      };

      groups = Object.entries(riskGroups).map(([risk, employees]) => ({
        category: `${risk} Risk Employees`,
        count: employees.length,
        avgHealthScore: Math.round(employees.reduce((sum, emp) => sum + emp.healthScore, 0) / employees.length) || 0,
        avgEngagement: Math.round(employees.reduce((sum, emp) => sum + emp.engagement, 0) / employees.length) || 0,
        activeRecommendations: employees.reduce((sum, emp) => sum + emp.activeRecs, 0),
        riskLevel: risk as 'Low' | 'Medium' | 'High',
        description: risk === 'Low' ? 'Healthy employees with good metrics' : 
                    risk === 'Medium' ? 'Employees needing moderate attention' : 
                    'Employees requiring immediate intervention'
      })).filter(group => group.count > 0);
    } 
    else if (view === 'score') {
      const scoreRanges = {
        'Excellent (90-100)': employeeData.filter(emp => emp.healthScore >= 90),
        'Good (75-89)': employeeData.filter(emp => emp.healthScore >= 75 && emp.healthScore < 90),
        'Fair (50-74)': employeeData.filter(emp => emp.healthScore >= 50 && emp.healthScore < 75),
        'Poor (25-49)': employeeData.filter(emp => emp.healthScore >= 25 && emp.healthScore < 50),
        'Critical (<25)': employeeData.filter(emp => emp.healthScore < 25)
      };

      groups = Object.entries(scoreRanges).map(([range, employees]) => ({
        category: range,
        count: employees.length,
        avgHealthScore: Math.round(employees.reduce((sum, emp) => sum + emp.healthScore, 0) / employees.length) || 0,
        avgEngagement: Math.round(employees.reduce((sum, emp) => sum + emp.engagement, 0) / employees.length) || 0,
        activeRecommendations: employees.reduce((sum, emp) => sum + emp.activeRecs, 0),
        riskLevel: employees.length > 0 ? getRiskLevel(employees[0].healthScore) : 'Low' as 'Low' | 'Medium' | 'High',
        description: `Employees with health scores in ${range.toLowerCase()} range`
      })).filter(group => group.count > 0);
    }

    
    return res.status(200).json({ groups });
    
  } catch (error) {
    console.error('Error fetching health overview:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  switch (req.method) {
    case 'GET':
      await GET(req, res);
      break;
    default:
      res.status(405).json({ error: 'Method not allowed' });
  }
}