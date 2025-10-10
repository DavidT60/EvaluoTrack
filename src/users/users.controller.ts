import { Get, Post, Body, Param, Delete, Put } from '@nestjs/common';
import { Controller } from '@nestjs/common';
import { UsersService } from './users.service';
import { AuthService } from '../auth/auth.service';

@Controller('users')
export class UsersController {
    constructor(
       private readonly usersService: UsersService,
       private authService: AuthService,
      ) {}

    @Post('singup')
    async create(@Body() body: Partial<[]>) {
      console.log("Calling Post Request controller....")
      return await this.usersService.create(body);
    }

  
    @Post('login')
    async login(@Body() body) {
      console.log("Calling Post Request controller....")
      let user = await this.authService.validateUser(body.email, body.password);
      return this.authService.login(user);
      // return await this.usersService.create(body);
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
