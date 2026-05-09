import { BaseEntity } from "src/database/base/base.entity";
import { User } from "src/user/entities/user.entity";
import { Column, Entity, ManyToOne } from "typeorm";

@Entity()
export class Group extends BaseEntity {

    @Column()
    name!:string

    @ManyToOne(()=> User,(user)=> user.ownedGroups)
    owner!:User
}
