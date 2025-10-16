import { Controller, Get, Post, Body } from '@nestjs/common';
import { TodoService } from './todo.service';

@Controller('todo')
export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  @Get()
  async getTodos() {
    return this.todoService.findAll();
  }

  @Post('add')
  async addTodo(@Body() body: { name: string; keterangan: string }) {
    return this.todoService.create(body);
  }

  @Post('update')
  async updateTodo(
    @Body() body: { id: number; name: string; keterangan: string },
  ) {
    return this.todoService.update(body);
  }

  @Post('delete')
  async deleteTodo(@Body() body: { id: number }) {
    return this.todoService.delete(body.id);
  }
}
