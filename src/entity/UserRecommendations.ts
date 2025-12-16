import { Column, Entity, Index, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { TimestampedEntity } from "./TimestampedEntity";
import type { User } from "./User";
import type { RecommendationStep } from "./RecommendationSteps";

@Entity('user_recommendations')
@Index(['userId', 'createdWhen'])
export class UserRecommendations extends TimestampedEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'user_id' })
  userId: number;

  @ManyToOne("User", "recommendations")
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ name: 'recommendation_id' })
  recommendationId: number;

  @Column({ name: 'rec_number', length: 10 })
  recNumber: string;

  @Column({ length: 255 })
  title: string;

  @Column({ length: 500, nullable: true })
  subtitle: string;

  @Column({ default: 'MEDIUM' })
  priority: string;

  @Column({ default: 'Not Started' })
  status: string;

  @Column({ length: 50, nullable: true })
  timeframe: string;

  @OneToMany("RecommendationStep", "recommendation", { cascade: true })
  steps: RecommendationStep[];
}