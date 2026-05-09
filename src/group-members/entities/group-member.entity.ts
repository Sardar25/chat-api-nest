import { BaseEntity } from "src/database/base/base.entity";
import { Group } from "src/group/entities/group.entity";
import { User } from "src/user/entities/user.entity";
import {  Entity, JoinColumn, ManyToOne, OneToOne, Unique } from "typeorm";

@Entity()
@Unique(['user','group'])
export class GroupMember extends BaseEntity {

    @ManyToOne(()=> User)
    @JoinColumn({ name:'user_id' })
    user!:User
   
    @ManyToOne(()=> Group)
    @JoinColumn({ name:'group_id' })
    group!:Group

}
