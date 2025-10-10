import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { comparePassword } from '../common/utils/password.util';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async validateUser(email: string, password: string): Promise<any> {
    console.log("Auth")
    console.log(email)
    const user = await this.usersService.findOneUserEmail(email);
    if (user) {
       let user_valided =  await comparePassword(password, user['password_hash'])
       console.log(user_valided)
       if (user_valided) return user
       return user_valided
    }
    return false;
  }

  async login(user: any) {
    const payload = { sub: user.id };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
