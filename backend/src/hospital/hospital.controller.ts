import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common'
import { HospitalService } from './hospital.service'
import { JwtAuthGuard } from '../auth/jwt.guard'
import { RolesGuard } from '../auth/roles.guard'
import { Roles } from '../auth/roles.decorator'

@Controller('hospitals')
export class HospitalController {
  constructor(private service: HospitalService) {}

  @Get()
  getAll() {
    return this.service.findAll()
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Post()
  create(@Body() body) {
    return this.service.create(body)
  }
}
