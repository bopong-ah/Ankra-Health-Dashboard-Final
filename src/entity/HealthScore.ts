import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { TimestampedEntity } from "./TimestampedEntity";
import type { User } from "./User";

@Entity('health_scores')
@Index(['userId', 'createdWhen'])
export class HealthScore extends TimestampedEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'user_id' })
  userId: number;

  @ManyToOne("User", "healthScores")
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ name: 'document_id', length: 50, nullable: true })
  documentId: string;

  // Score components
  @Column({ name: 'glucose_control', type: 'int', nullable: true })
  glucoseControl: number | null;

  @Column({ name: 'lipid_profile', type: 'int', nullable: true })
  lipidProfile: number | null;

  @Column({ name: 'blood_pressure', type: 'int', nullable: true })
  bloodPressure: number | null;

  @Column({ name: 'body_composition', type: 'int', nullable: true })
  bodyComposition: number | null;

  @Column({ name: 'lifestyle_factors', type: 'int', nullable: true })
  lifestyleFactors: number | null;

  @Column({ name: 'overall_score', type: 'int' })
  overallScore: number | null;

  @Column({ name: 'assessment_summary', type: 'text', nullable: true })
  assessmentSummary: string | null;

  // Additional scores
  @Column({ type: 'int', nullable: true })
  ahs: number | null;

  @Column({ type: 'int', nullable: true })
  cbs: number | null;

  @Column({ type: 'int', nullable: true })
  lqs: number | null;
}