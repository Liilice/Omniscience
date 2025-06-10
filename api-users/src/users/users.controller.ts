import { Controller, Get, Post, Body, Patch, Param, Delete, NotFoundException } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { EntityNotFoundError } from 'typeorm';

@ApiTags('👯‍♀️ User API ')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @ApiOperation({description:'List users', summary:'Fetch a list of patients'})
  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @ApiOperation({
    description: 'Describe a user',
    summary: 'Describe a user',
  })
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(id);
  }

  @ApiOperation({
    description: 'Create a new user',
    summary: 'Create a new user',
  })
  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @ApiOperation({
    description: 'Patch a user',
    summary: 'Patch an existing user',
  })
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(id, updateUserDto);
  }

  @ApiOperation({
    description: 'Remove a user',
    summary: 'Remove an existing user',
  })
  @Delete(':id')
  remove(@Param('id') id: string) {
    try {
      return this.usersService.remove(id);
    } catch (exception){
      if (exception instanceof EntityNotFoundError){
        throw new NotFoundException(`No user with id ${id}`)
      }
      throw exception;
    }
  }
}
