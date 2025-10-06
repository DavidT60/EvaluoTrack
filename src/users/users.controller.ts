import { Get, Post, Body, Param, Delete, Put } from '@nestjs/common';
import { Controller } from '@nestjs/common';
import { UsersService } from './users.service';
import { User } from './user.entity';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) {}

    @Post()
    async create(@Body() body: Partial<[]>) {
      console.log("Calling Post Request....")
      console.log("User Body...")
      return await this.usersService.create(body);
    }
  
    @Post('login')
    async login(@Body() body: Partial<[]>) {
      console.log("Calling Post Request....")
      console.log("User Body...")
      let user = await this.usersService.login(body);
      console.log(user)
      return user 
      // return await this.usersService.create(body);
    }
  

    @Get()
    findAll() {
      console.log("All the userss")
      return this.usersService.findAll();
    }
  
    @Get(':id')
    findOne(@Param('id') id: string) {
      return this.usersService.findOne(id);
    }
  
    @Put(':id')
    update(@Param('id') id: string, @Body() body: Partial<[]>) {
      return this.usersService.update(id, body);
    }
  
    @Delete(':id')
    remove(@Param('id') id: string) {
      return this.usersService.remove(id);
    }
}
