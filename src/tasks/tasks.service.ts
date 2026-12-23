import { Injectable } from '@nestjs/common';
import { GraphQLError } from 'graphql';
import { Prisma } from '../generated/prisma/client.js';

import { prisma } from '../lib/prisma.js';
import { TaskCreateDto } from './dto/create.task.js';

@Injectable()
export class TasksService {
  async getAll(userId: string) {
    return prisma.task.findMany({
      where: {
        userId,
        isArchived: false,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async create(userId: string, input: TaskCreateDto) {
    if (!input.title?.trim()) {
      throw new GraphQLError('Task title is required', {
        extensions: {
          code: 'BAD_USER_INPUT',
        },
      });
    }

    try {
      return await prisma.task.create({
        data: {
          title: input.title.trim(),
          description: input.description,
          status: input.status,
          priority: input.priority,
          trackingType: input.trackingType,
          unit: input.unit,
          initialValue: input.initialValue,
          targetValue: input.targetValue,
          dueDate: input.dueDate,
          startDate: input.startDate,
          userId,
        },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        throw new GraphQLError('Failed to create task', {
          extensions: {
            code: 'BAD_USER_INPUT',
          },
        });
      }

      throw error;
    }
  }

  async findOne(userId: string, taskId: string) {
    const task = await prisma.task.findFirst({
      where: {
        id: taskId,
        userId,
        isArchived: false,
      },
    });

    if (!task) {
      throw new GraphQLError('Task not found', {
        extensions: {
          code: 'NOT_FOUND',
        },
      });
    }

    return task;
  }
}
