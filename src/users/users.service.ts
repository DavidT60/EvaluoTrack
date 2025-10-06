import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';


@Injectable()
export class UsersService {
 
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}

  async create(user_body: object){
    console.log(user_body)
    // inser info data base 

    user_body['username'] = `${user_body}` 
    user_body['name'] = `${user_body}` 
    user_body['last_name'] = `${user_body}`
    user_body['password_hash'] = user_body['password'] 
    // Create a new User entity instance
    const newUser = this.userRepo.create(user_body);

    // Save it in the database
    return await this.userRepo.save(newUser);
  }

  async login(user_body: object){
    // console.log(user_body)
    // inser info data base 

    return this.userRepo.findOne({ where: { email:user_body['email'] } });

  }


  async findAll(){
    console.log("Call Services...")
    return 'hello';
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
