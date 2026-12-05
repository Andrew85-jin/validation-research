import {
  Check,
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Check(
  'CHK_candidate_firstName_length',
  'char_length("firstName") BETWEEN 2 AND 50',
)
@Check(
  'CHK_candidate_lastName_length',
  'char_length("lastName") BETWEEN 2 AND 50',
)
@Check(
  'CHK_candidate_email_format',
  `char_length("email") BETWEEN 3 AND 254 AND "email" ~* '^[^[:space:]@]+@[^[:space:]@]+\\.[^[:space:]@]+$'`,
)
@Check(
  'CHK_candidate_phone_format',
  `"phone" IS NULL OR "phone" ~ '^[+]?[0-9 ()-]{7,20}$'`,
)
@Entity('candidates')
export class Candidate {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 50 })
  firstName!: string;

  @Column({ type: 'varchar', length: 50 })
  lastName!: string;

  @Column({ type: 'varchar', length: 254, unique: true })
  email!: string;

  @Column({ type: 'varchar', length: 20, nullable: true })
  phone!: string;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;
}
