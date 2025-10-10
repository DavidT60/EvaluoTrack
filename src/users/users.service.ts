import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { hashPassword, comparePassword} from '../common/utils/password.util'; 

@Injectable()
export class UsersService {
 
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}

  async create(user_body: object){
    console.log("Creating User Information...")

    user_body['username'] = `${user_body['email']}` 
    user_body['password_hash'] =  await hashPassword(user_body['password'])


    const keysToKeep = ['username', 'password_hash', 'email'];

     // 1. Find the keys to remove
    const allKeys = Object.keys(user_body);
    const keysToRemove = allKeys.filter(key => !keysToKeep.includes(key));

    // 2. Iterate and delete
    keysToRemove.forEach(key => {
       delete user_body[key];
    });

    // Create a new User entity instance
    const newUser = this.userRepo.create(user_body);

    // Save it in the database
    const user_create = await this.userRepo.save(newUser);
    console.log(user_create)
    return user_create
  }


  async findOneUserEmail(email: string): Promise<{}> {
    return await this.userRepo.findOne({ where: { email:email }});
  }

  async findOne(id: string): Promise<[]> {
    return [];
  }

  async update(id: string, data: Partial<[]>): Promise<[]> {
    // await this.userRepo.update(id, data);
    return [];
  }

  async remove(id: string): Promise<[]> {
    return [];
  }

}
