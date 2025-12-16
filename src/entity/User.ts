import { Column, Entity, Index, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { TimestampedEntity } from "./TimestampedEntity";
import type { UserInfo } from "./UserInfo";
import type { UserBiometric } from "./UserBiometric";
import type { HealthScore } from "./HealthScore";
import type { UserRecommendations } from "./UserRecommendations";
import type { UserQuestionnaire } from "./UserQuestionnaire";

@Entity('users')
export class User extends TimestampedEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  @Index()
  email: string;

  @Column({ name: 'last_login', type: 'datetime', nullable: true })
  lastLogin: Date | null;

  @OneToOne("UserInfo", "user")
  userInfo: UserInfo;

  @OneToMany("UserBiometric", "user")
  biometrics: UserBiometric[];

  @OneToMany("HealthScore", "user")
  healthScores: HealthScore[];

  @OneToMany("UserRecommendations", "user")
  recommendations: UserRecommendations[];

  @OneToMany("UserQuestionnaire", "user")
  questionnaires: UserQuestionnaire[];
}