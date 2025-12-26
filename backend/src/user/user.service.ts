import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { User } from './user.entity'

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>
  ) {}

  findByEmail(email: string) {
    return this.userRepo.findOne({
      where: { email }
    })
  }

  create(data: Partial<User>) {
    const user = this.userRepo.create(data)
    return this.userRepo.save(user)
  }
}
