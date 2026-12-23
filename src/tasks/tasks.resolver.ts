import { Args, Resolver, Mutation, Context, Query } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';

import { TasksService } from './tasks.service.js';
import { TaskCreateDto } from './dto/create.task.js';
import { TaskType } from './type/task.type.js';
import { GqlAuthGuard } from '../auth/gql-auth.guard.js';
import type { GraphQLContext } from '../auth/type/graphql-context.js';

@Resolver(() => TaskType)
@UseGuards(GqlAuthGuard)
export class TasksResolver {
  constructor(private readonly tasksService: TasksService) {}

  @Query(() => [TaskType])
  getTasks(@Context() context: GraphQLContext) {
    return this.tasksService.getAll(context.req.user!.sub);
  }

  @Mutation(() => TaskType)
  createTask(
    @Context() context: GraphQLContext,
    @Args('input') input: TaskCreateDto,
  ) {
    return this.tasksService.create(context.req.user!.sub, input);
  }
}
