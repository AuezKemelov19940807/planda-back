import {
  Field,
  Float,
  GraphQLISODateTime,
  InputType,
  registerEnumType,
} from '@nestjs/graphql';

import {
  IsDate,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  IsNotEmpty,
} from 'class-validator';

import {
  TaskPriority,
  TaskStatus,
  TrackingType,
} from '../../generated/prisma/enums.js';

registerEnumType(TaskPriority, { name: 'TaskPriority' });
registerEnumType(TaskStatus, { name: 'TaskStatus' });
registerEnumType(TrackingType, { name: 'TrackingType' });

@InputType()
export class TaskUpdateDto {
  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  title?: string;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  description?: string;

  @Field(() => TaskStatus, { nullable: true })
  @IsOptional()
  @IsEnum(TaskStatus)
  status?: TaskStatus;

  @Field(() => TaskPriority, { nullable: true })
  @IsOptional()
  @IsEnum(TaskPriority)
  priority?: TaskPriority;

  @Field(() => TrackingType, { nullable: true })
  @IsOptional()
  @IsEnum(TrackingType)
  trackingType?: TrackingType;

  @Field(() => String, { nullable: true })
  @IsOptional()
  @IsString()
  unit?: string;

  @Field(() => Float, { nullable: true })
  @IsOptional()
  @IsNumber()
  initialValue?: number;

  @Field(() => Float, { nullable: true })
  @IsOptional()
  @IsNumber()
  targetValue?: number;

  @Field(() => GraphQLISODateTime, { nullable: true })
  @IsOptional()
  @IsDate()
  dueDate?: Date;

  @Field(() => GraphQLISODateTime, { nullable: true })
  @IsOptional()
  @IsDate()
  startDate?: Date;
}
