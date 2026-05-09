import { BaseEntity } from 'src/database/base/base.entity';
import { Group } from 'src/group/entities/group.entity';
import { Column, Entity, OneToMany, Timestamp } from 'typeorm';

@Entity()
export class User extends BaseEntity {
  @Column()
  name!: string;

  @Column({ unique: true })
  email!: string;

  @Column({})
  password!: string;

  @Column({ nullable: true })
  refreshToken?: string;

  @Column({ nullable: true, type: 'timestamp' })
  refreshTokenExpiry?: Date;

  @OneToMany(()=> Group,(group)=> group.owner)
  ownedGroups?: Group[]
}
