import { ApiProperty } from '@nestjs/swagger';
import {
  IsArray,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';
import { Course } from 'src/courses/entities/course.entity';

export class CreateRoadmapDto {
  @ApiProperty({ description: 'User UUID', example: 'd01e30cc-dc84-4f3b-9542-4d9e02398d55' })
  @IsString()
  @IsNotEmpty()
  readonly userUuid: string;

  @ApiProperty({ description: 'Array of courses ID', example: [] })
  @IsArray()
  @IsOptional()
  readonly courseIds: string[];
}
