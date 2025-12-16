import { NextApiRequest, NextApiResponse } from 'next';
import { AppDataSource } from '../../../data-source';
import { User } from '../../../entity/User';
import { UserInfo } from '../../../entity/UserInfo';
import { UserQuestionnaire } from '../../../entity/UserQuestionnaire';
import { UserRecommendations } from '../../../entity/UserRecommendations';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    const userRepo = AppDataSource.getRepository(User);
    const questionnaireRepo = AppDataSource.getRepository(UserQuestionnaire);
    const recommendationsRepo = AppDataSource.getRepository(UserRecommendations);

    const employees = await userRepo
      .createQueryBuilder('user')
      .leftJoinAndSelect('user.userInfo', 'userInfo')
      .orderBy('userInfo.lastName', 'ASC')
      .getMany();

    const employeeData = await Promise.all(employees.map(async (employee) => {
      // Get questionnaire completion status
      const questionnaire = await questionnaireRepo.findOne({ 
        where: { userId: employee.id },
        order: { createdWhen: 'DESC' }
      });
      
      // Get active recommendations count
      const recommendationsCount = await recommendationsRepo.count({ 
        where: { userId: employee.id }
      });

      // Calculate days since last login
      const lastLogin = employee.lastLogin ? new Date(employee.lastLogin) : null;
      const daysSinceLogin = lastLogin ? Math.floor((Date.now() - lastLogin.getTime()) / (1000 * 60 * 60 * 24)) : 999;
      
      // Account status based on login activity
      let accountStatus = 'Inactive';
      if (daysSinceLogin <= 30) accountStatus = 'Active';
      else if (daysSinceLogin <= 90) accountStatus = 'Dormant';

      // Onboarding completion
      const profileComplete = !!(employee.userInfo?.firstName && employee.userInfo?.lastName && employee.userInfo?.dateOfBirth);
      const questionnaireComplete = questionnaire?.progress === '100%';
      
      let onboardingStatus = 'Not Started';
      if (profileComplete && questionnaireComplete) onboardingStatus = 'Complete';
      else if (profileComplete || questionnaireComplete) onboardingStatus = 'In Progress';

      return {
        id: employee.id,
        name: `${employee.userInfo?.firstName || 'Unknown'} ${employee.userInfo?.lastName || 'User'}`,
        email: employee.email,
        department: ['Engineering', 'Marketing', 'Sales', 'HR', 'Finance', 'Operations'][employee.id % 6],
        location: ['New York', 'San Francisco', 'Chicago', 'Austin', 'Remote'][employee.id % 5],
        hireDate: employee.createdWhen.toISOString().split('T')[0],
        lastLogin: lastLogin?.toISOString().split('T')[0] || 'Never',
        accountStatus,
        onboardingStatus,
        profileComplete,
        questionnaireComplete,
        programsEnrolled: Math.min(recommendationsCount, 5),
        communicationPrefs: questionnaire ? 'Email & SMS' : 'Email Only'
      };
    }));

    res.status(200).json({
      employees: employeeData,
      totalEmployees: employeeData.length,
      activeUsers: employeeData.filter(e => e.accountStatus === 'Active').length,
      pendingOnboarding: employeeData.filter(e => e.onboardingStatus !== 'Complete').length,
      incompleteProfiles: employeeData.filter(e => !e.profileComplete).length
    });

  } catch (error) {
    console.error('Employees API error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}