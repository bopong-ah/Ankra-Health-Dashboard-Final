import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { TimestampedEntity } from "./TimestampedEntity";
import type { User } from "./User";

@Entity('user_questionnaires')
@Index(['userId', 'createdWhen'])
export class UserQuestionnaire extends TimestampedEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'user_id' })
  userId: number;

  @ManyToOne("User", "questionnaires")
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ name: 'document_id', length: 50, nullable: true })
  documentId: string;

  @Column({ length: 10, default: '0%' })
  progress: string;

  // Health assessment
  @Column({ name: 'my_health', length: 50, nullable: true })
  myHealth: string;

  @Column({ name: 'health_now', length: 50, nullable: true })
  healthNow: string;

  @Column({ name: 'my_pain', length: 50, nullable: true })
  myPain: string;

  @Column({ name: 'physical_tiredness', length: 50, nullable: true })
  physicalTiredness: string;

  // Activity
  @Column({ name: 'walk_mile', length: 10, nullable: true })
  walkMile: string;

  @Column({ name: 'shortness_breath', length: 10, nullable: true })
  shortnessBreath: string;

  @Column({ name: 'walk_days', length: 10, nullable: true })
  walkDays: string;

  @Column({ name: 'moderate_activity', length: 50, nullable: true })
  moderateActivity: string;

  @Column({ name: 'sitting_hours', length: 10, nullable: true })
  sittingHours: string;

  // Nutrition
  @Column({ name: 'fruit_veg_servings', length: 10, nullable: true })
  fruitVegServings: string;

  @Column({ name: 'fast_food', length: 10, nullable: true })
  fastFood: string;

  @Column({ name: 'read_labels', length: 50, nullable: true })
  readLabels: string;

  // Sleep
  @Column({ name: 'sleep_quality', length: 50, nullable: true })
  sleepQuality: string;

  @Column({ name: 'sleep_hours', length: 10, nullable: true })
  sleepHours: string;

  @Column({ name: 'sleep_trouble', length: 10, nullable: true })
  sleepTrouble: string;

  // Mental health
  @Column({ name: 'stress_level', length: 50, nullable: true })
  stressLevel: string;

  @Column({ length: 50, nullable: true })
  depression: string;

  @Column({ name: 'emotional_support', length: 50, nullable: true })
  emotionalSupport: string;

  // Substance use
  @Column({ name: 'smoking_status', length: 50, nullable: true })
  smokingStatus: string;

  @Column({ name: 'alcohol_frequency', length: 50, nullable: true })
  alcoholFrequency: string;

  @Column({ name: 'drug_use', length: 10, nullable: true })
  drugUse: string;

  // Social determinants
  @Column({ name: 'financial_difficulty', length: 10, nullable: true })
  financialDifficulty: string;

  @Column({ name: 'healthcare_access', length: 50, nullable: true })
  healthcareAccess: string;

  @Column({ name: 'transportation_issues', length: 50, nullable: true })
  transportationIssues: string;

  // Medical history
  @Column({ name: 'chronic_illnesses', type: 'text', nullable: true })
  chronicIllnesses: string;

  @Column({ name: 'hospitalization_history', type: 'text', nullable: true })
  hospitalizationHistory: string;

  @Column({ name: 'health_story', type: 'text', nullable: true })
  healthStory: string;
}