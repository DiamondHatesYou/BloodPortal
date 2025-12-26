import {
  Injectable,
  BadRequestException,
  UnauthorizedException
} from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import * as bcrypt from 'bcrypt'
import { UserService } from '../user/user.service'

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService
  ) {}

  async register(data: { name: string; email: string; password: string }) {
    const existing = await this.userService.findByEmail(data.email)
    if (existing) {
      throw new BadRequestException('Email already exists')
    }

    const hash = await bcrypt.hash(data.password, 10)

    await this.userService.create({
      name: data.name,
      email: data.email,
      password: hash,
      role: 'user'
    })

    return { message: 'Registered successfully' }
  }

  async login(email: string, password: string) {
    const user = await this.userService.findByEmail(email)

    if (!user) {
      throw new UnauthorizedException('Invalid email or password')
    }

    const match = await bcrypt.compare(password, user.password)
    if (!match) {
      throw new UnauthorizedException('Invalid email or password')
    }

    return {
      access_token: this.jwtService.sign({
        sub: user.id,
        role: user.role
      })
    }
  }
}
