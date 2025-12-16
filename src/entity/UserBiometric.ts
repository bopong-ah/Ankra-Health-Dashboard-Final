import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { TimestampedEntity } from "./TimestampedEntity";
import type { User } from "./User";

@Entity('user_biometrics')
@Index(['userId', 'createdWhen'])
export class UserBiometric extends TimestampedEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'user_id' })
  userId: number;

  @ManyToOne("User", "biometrics")
  @JoinColumn({ name: 'user_id' })
  user: User;

  // Cholesterol metrics
  @Column({ name: 'total_cholesterol', type: 'decimal', precision: 6, scale: 2, nullable: true })
  totalCholesterol: number | null;

  @Column({ type: 'decimal', precision: 6, scale: 2, nullable: true })
  triglycerides: number | null;

  @Column({ name: 'chol_hdl_ratio', type: 'decimal', precision: 6, scale: 2, nullable: true })
  cholHdlRatio: number | null;

  @Column({ type: 'decimal', precision: 6, scale: 2, nullable: true })
  hdl: number | null;

  @Column({ type: 'decimal', precision: 6, scale: 2, nullable: true })
  ldl: number | null;

  @Column({ name: 'non_hdl_cholesterol', type: 'decimal', precision: 6, scale: 2, nullable: true })
  nonHdlCholesterol: number | null;

  // Blood cell counts
  @Column({ type: 'decimal', precision: 6, scale: 2, nullable: true })
  wbc: number | null;

  @Column({ type: 'decimal', precision: 6, scale: 2, nullable: true })
  rbc: number | null;

  @Column({ type: 'decimal', precision: 6, scale: 2, nullable: true })
  hemoglobin: number | null;

  @Column({ type: 'decimal', precision: 6, scale: 2, nullable: true })
  hematocrit: number | null;

  @Column({ name: 'platelet_count', type: 'decimal', precision: 6, scale: 2, nullable: true })
  plateletCount: number | null;

  // Metabolic markers
  @Column({ type: 'decimal', precision: 6, scale: 2, nullable: true })
  glucose: number | null;

  @Column({ name: 'hemoglobin_a1c', type: 'decimal', precision: 6, scale: 2, nullable: true })
  hemoglobinA1c: number | null;

  @Column({ type: 'decimal', precision: 6, scale: 2, nullable: true })
  insulin: number | null;

  // Kidney function
  @Column({ type: 'decimal', precision: 6, scale: 2, nullable: true })
  bun: number | null;

  @Column({ type: 'decimal', precision: 6, scale: 2, nullable: true })
  creatinine: number | null;

  @Column({ type: 'decimal', precision: 6, scale: 2, nullable: true })
  egfr: number | null;

  // Electrolytes
  @Column({ type: 'decimal', precision: 6, scale: 2, nullable: true })
  sodium: number | null;

  @Column({ type: 'decimal', precision: 6, scale: 2, nullable: true })
  potassium: number | null;

  @Column({ type: 'decimal', precision: 6, scale: 2, nullable: true })
  chloride: number | null;

  // Liver function
  @Column({ type: 'decimal', precision: 6, scale: 2, nullable: true })
  ast: number | null;

  @Column({ type: 'decimal', precision: 6, scale: 2, nullable: true })
  alt: number | null;

  @Column({ name: 'alkaline_phosphatase', type: 'decimal', precision: 6, scale: 2, nullable: true })
  alkalinePhosphatase: number | null;

  // Other markers (simplified - you can add more as needed)
  @Column({ name: 'vitamin_d', type: 'decimal', precision: 6, scale: 2, nullable: true })
  vitaminD: number | null;

  @Column({ type: 'decimal', precision: 6, scale: 2, nullable: true })
  tsh: number | null;

  @Column({ type: 'decimal', precision: 6, scale: 2, nullable: true })
  crp: number | null;
}