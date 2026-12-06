import { ObjectType, Field, ID } from '@nestjs/graphql';
import { TransactionType } from '../../generated/prisma/enums.js';

@ObjectType()
export class TransactionCategory {
  @Field(() => ID)
  id!: string;

  @Field()
  name!: string;

  @Field(() => String, { nullable: true })
  icon!: string | null;

  @Field(() => TransactionType)
  type!: TransactionType;
}
