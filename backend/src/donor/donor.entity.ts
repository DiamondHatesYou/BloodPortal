import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm'

@Entity()
export class Donor {
  @PrimaryGeneratedColumn()
  id: number

  @Column()
  name: string

  @Column()
  bloodGroup: string

  @Column()
  city: string

  @Column({ nullable: true })
  phone: string

  @Column({ default: true })
  available: boolean
}
