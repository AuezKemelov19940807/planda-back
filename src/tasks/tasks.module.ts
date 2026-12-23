import { Module } from '@nestjs/common';
import { TasksService } from './tasks.service.js';
import { TasksResolver } from './tasks.resolver.js';

@Module({
  providers: [TasksService, TasksResolver],
  exports: [TasksService],
})
export class TasksModule {}
