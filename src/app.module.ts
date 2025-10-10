import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';

// entities //
import { User } from './users/user.entity';
import { Permission } from './users/permission.entity';
import { GroupAccess } from './users/group-access.entity';
import {AuthModule} from './auth/auth.module'

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '1234',
      database: 'evaluoTrack',
      entities: [User, Permission, GroupAccess],   
      synchronize: true,
    }),
    UsersModule, AuthModule
  ],
})
export class AppModule {}
