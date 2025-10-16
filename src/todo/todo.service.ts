import { Injectable } from '@nestjs/common';
import { PrismaClient, Todo } from '@prisma/client';

@Injectable()
export class TodoService {
  private prisma = new PrismaClient();

  async findAll(): Promise<Todo[]> {
    return this.prisma.todo.findMany();
  }

  async create(data: { name: string; keterangan: string }): Promise<Todo> {
    return this.prisma.todo.create({ data });
  }

  async update(data: {
    id: number;
    name: string;
    keterangan: string;
  }): Promise<Todo> {
    return this.prisma.todo.update({
      where: { id: data.id },
      data: { name: data.name, keterangan: data.keterangan },
    });
  }

  async delete(id: number): Promise<Todo> {
    return this.prisma.todo.delete({ where: { id } });
  }
}
