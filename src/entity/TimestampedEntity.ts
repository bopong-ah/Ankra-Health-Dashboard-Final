import { BaseEntity, CreateDateColumn, UpdateDateColumn } from "typeorm";

export abstract class TimestampedEntity extends BaseEntity {
  @CreateDateColumn({ name: 'created_when' })
  createdWhen: Date;

  @UpdateDateColumn({ name: 'touched_when' })
  touchedWhen: Date;
}