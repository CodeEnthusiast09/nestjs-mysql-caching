import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Todo } from './entities/todo.entity';
import { Repository } from 'typeorm';

@Injectable()
export class TodosService {
  constructor(
    @InjectRepository(Todo)
    private readonly todoRepo: Repository<Todo>,
  ) {}

  async create(createTodoDto: CreateTodoDto) {
    const todo = this.todoRepo.create(createTodoDto);

    const savedTodo = await this.todoRepo.save(todo);

    return savedTodo;
  }

  async findAll() {
    const todos = await this.todoRepo.find();

    return todos;
  }

  async findOne(id: number) {
    const todo = await this.todoRepo.findOne({
      where: { id: id },
    });

    return todo;
  }

  async update(id: number, updateTodoDto: UpdateTodoDto) {
    const todo = await this.todoRepo.findOne({ where: { id: id } });

    if (!todo) {
      throw new NotFoundException(`Todo with id ${id} not found`);
    }

    Object.assign(todo, updateTodoDto);

    const updatedTodo = await this.todoRepo.save(todo);

    return updatedTodo;
  }

  async remove(id: number) {
    const todo = await this.todoRepo.findOne({ where: { id: id } });

    if (!todo) {
      throw new NotFoundException(`Todo with ${id} not found`);
    }

    const deletedTodo = await this.todoRepo.remove(todo);

    return deletedTodo;
  }
}
