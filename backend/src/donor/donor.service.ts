import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Donor } from './donor.entity'

@Injectable()
export class DonorService {
  constructor(
    @InjectRepository(Donor)
    private readonly donorRepo: Repository<Donor>
  ) {}

  findAll() {
    return this.donorRepo.find()
  }

  create(data: Partial<Donor>) {
    const donor = this.donorRepo.create(data)
    return this.donorRepo.save(donor)
  }

  async update(id: number, data: Partial<Donor>) {
    await this.donorRepo.update(id, {
      name: data.name,
      bloodGroup: data.bloodGroup,
      city: data.city,
      available: data.available
    })

    return this.donorRepo.findOne({ where: { id } })
  }

  remove(id: number) {
    return this.donorRepo.delete(id)
  }
}
