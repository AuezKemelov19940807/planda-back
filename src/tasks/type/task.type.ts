import { Field, Float, ID, ObjectType } from '@nestjs/graphql';
import {
  TaskPriority,
  TaskStatus,
  TrackingType,
} from '../../generated/prisma/enums.js';

@ObjectType()
export class TaskType {
  @Field(() => ID)
  id: string;

  @Field()
  title: string;

  @Field({ nullable: true })
  description?: string;

  @Field(() => TaskStatus)
  status: TaskStatus;

  @Field(() => TaskPriority)
  priority: TaskPriority;

  @Field(() => TrackingType)
  trackingType: TrackingType;

  @Field()
  isArchived: boolean;

  @Field({ nullable: true })
  unit?: string;

  @Field(() => Float, { nullable: true })
  initialValue?: number;

  @Field(() => Float, { nullable: true })
  targetValue?: number;

  @Field({ nullable: true })
  dueDate?: Date;

  @Field({ nullable: true })
  completedAt?: Date;

  @Field({ nullable: true })
  startDate?: Date;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}
