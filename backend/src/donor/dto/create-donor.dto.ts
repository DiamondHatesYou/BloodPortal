import { IsString, IsBoolean, IsIn } from 'class-validator'

export class CreateDonorDto {
  @IsString()
  name: string

  @IsIn(['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'])
  bloodGroup: string

  @IsString()
  city: string

  @IsString()
  phone: string

  @IsBoolean()
  available: boolean
}
