import { Module, forwardRef } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthService } from './auth.service';
import { UsersModule } from '../users/users.module';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';


@Module({
  imports: [
    forwardRef(() => UsersModule), // <- import UsersModule so AuthService can use UsersService
    JwtModule.register({
      secret: '567565675W', // replace with your secret
      signOptions: { expiresIn: '1h' },
    }),
  ],
  providers: [AuthService],
  exports: [AuthService],
})
export class AuthModule {}