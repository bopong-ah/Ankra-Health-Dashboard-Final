import { BaseEntity, Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import type { UserRecommendations } from "./UserRecommendations";

@Entity('recommendation_steps')
export class RecommendationStep extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'recommendation_id' })
  recommendationId: number;

  @ManyToOne("UserRecommendations", "steps", { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'recommendation_id' })
  recommendation: UserRecommendations;

  @Column({ name: 'step_number', type: 'int' })
  stepNumber: number;

  @Column({ type: 'text' })
  description: string;
}