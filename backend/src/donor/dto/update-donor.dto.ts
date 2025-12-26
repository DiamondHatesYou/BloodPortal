import { IsOptional, IsString, IsBoolean, IsIn } from 'class-validator'

export class UpdateDonorDto {
  @IsOptional()
  @IsString()
  name?: string

  @IsOptional()
  @IsIn(['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'])
  bloodGroup?: string

  @IsOptional()
  @IsString()
  city?: string

  @IsOptional()
  @IsBoolean()
  available?: boolean
}
