import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity';
import { Permission } from './permission.entity';
import { GroupAccess } from './group-access.entity';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';

@Module({
  imports: [TypeOrmModule.forFeature([User, Permission, GroupAccess])],
  providers: [UsersService],
  controllers: [UsersController],
})
export class UsersModule {}