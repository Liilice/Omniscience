import { PartialType } from '@nestjs/swagger';
import { CreateUserDto } from './create-user.dto';
import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateUserDto extends PartialType(CreateUserDto) {
  @ApiProperty({ description: 'firstname', example: 'Guillaume' })
  @IsString()
  @IsOptional()
  firstname: string;

  @ApiProperty({ description: 'lastname', example: 'Reboullet' })
  @IsString()
  @IsOptional()
  lastname: string;

  @ApiProperty({ description: 'email', example: 'test@gmail.com' })
  @IsString()
  @IsOptional()
  email: string;

  @ApiProperty({ description: 'password', example: 'test' })
  @IsString()
  @IsOptional()
  password: string;

  @ApiProperty({ description: 'score', example: '0' })
  @IsNumber()
  @IsOptional()
  score: number;
}
