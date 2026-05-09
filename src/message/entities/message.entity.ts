import { BaseEntity } from "src/database/base/base.entity";
import { Group } from "src/group/entities/group.entity";
import { User } from "src/user/entities/user.entity";
import { Column, Entity, JoinColumn, ManyToOne } from "typeorm";

@Entity()
export class Message extends BaseEntity {

   @Column() 
   content!:string

   @ManyToOne(()=> User)
   @JoinColumn({ name: 'sender_id' })
   sender!:User

   @ManyToOne(()=> Group)
   @JoinColumn({ name: 'group_id' })
   group!:Group
}
