import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export default class Hashtag {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'varchar',
    length: 100,
    unique: true,
  })
  name: string;
}
