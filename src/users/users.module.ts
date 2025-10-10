import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity';
import { Permission } from './permission.entity';
import { GroupAccess } from './group-access.entity';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { AuthModule } from '../auth/auth.module'; // 👈 import AuthModule
import { AuthService } from '../auth/auth.service'; // 👈 import AuthModule

@Module({
  imports: [TypeOrmModule.forFeature([User, Permission, GroupAccess]),forwardRef(() => AuthModule)],
  providers: [UsersService ],
  controllers: [UsersController],
  exports: [UsersService], // <-- VERY IMPORTANT
})
export class UsersModule {}