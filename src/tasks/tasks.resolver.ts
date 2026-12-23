import { Args, Resolver, Mutation, Context, Query, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';

import { TasksService } from './tasks.service.js';
import { TaskCreateDto } from './dto/create.task.js';
import { TaskType } from './type/task.type.js';
import { GqlAuthGuard } from '../auth/gql-auth.guard.js';
import type { GraphQLContext } from '../auth/type/graphql-context.js';
import { TaskUpdateDto } from './dto/update.task.js';

@Resolver(() => TaskType)
@UseGuards(GqlAuthGuard)
export class TasksResolver {
  constructor(private readonly tasksService: TasksService) {}

  @Query(() => [TaskType])
  getTasks(@Context() context: GraphQLContext) {
    return this.tasksService.getAll(context.req.user!.sub);
  }

  @Query(() => TaskType)
  getTask(
    @Context() context: GraphQLContext,
    @Args('taskId', { type: () => ID }) taskId: string,
  ) {
    return this.tasksService.findOne(context.req.user!.sub, taskId);
  }

  @Mutation(() => TaskType)
  createTask(
    @Context() context: GraphQLContext,
    @Args('input') input: TaskCreateDto,
  ) {
    return this.tasksService.create(context.req.user!.sub, input);
  }

  @Mutation(() => Boolean)
  removeTask(
    @Context() context: GraphQLContext,
    @Args('taskId', { type: () => ID }) taskId: string,
  ) {
    return this.tasksService.remove(context.req.user!.sub, taskId);
  }

  @Mutation(() => TaskType)
  updateTask(
    @Context() context: GraphQLContext,
    @Args('taskId', { type: () => ID }) taskId: string,
    @Args('input') input: TaskUpdateDto,
  ) {
    return this.tasksService.update(context.req.user!.sub, taskId, input);
  }
}
