import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import { TimestampedEntity } from "./TimestampedEntity";

@Entity('health_metrics_summary')
export class HealthMetricsSummary extends TimestampedEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'metric_type', length: 50 })
  metricType: string; // e.g., 'total_cholesterol', 'glucose', 'hemoglobin_a1c'

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  average: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  min: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  max: number;

  @Column({ type: 'int' })
  count: number;

  @Column({ type: 'date', nullable: true })
  calculatedDate: Date;
}