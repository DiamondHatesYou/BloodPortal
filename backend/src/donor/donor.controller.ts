import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  UseGuards
} from '@nestjs/common'
import { DonorService } from './donor.service'
import { CreateDonorDto } from './dto/create-donor.dto'
import { UpdateDonorDto } from './dto/update-donor.dto'
import { JwtAuthGuard } from '../auth/jwt.guard'
import { RolesGuard } from '../auth/roles.guard'
import { Roles } from '../auth/roles.decorator'

@Controller('donors')
export class DonorController {
  constructor(private readonly donorService: DonorService) {}

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  findAll() {
    return this.donorService.findAll()
  }

  @Post()
  create(@Body() body: CreateDonorDto) {
    return this.donorService.create(body)
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  update(
    @Param('id') id: number,
    @Body() body: UpdateDonorDto
  ) {
    return this.donorService.update(id, body)
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  remove(@Param('id') id: number) {
    return this.donorService.remove(id)
  }
}
