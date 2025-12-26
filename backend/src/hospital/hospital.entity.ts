import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm'

@Entity()
export class Hospital {
  @PrimaryGeneratedColumn()
  id: number

  @Column()
  name: string

  @Column()
  city: string

  @Column('double precision')
  latitude: number

  @Column('double precision')
  longitude: number

  @Column()
  contact: string
}
