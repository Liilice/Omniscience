import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateRoadmapDto } from './create-roadmap.dto';
import { IsArray, IsOptional, IsString } from 'class-validator';

export class UpdateRoadmapDto extends PartialType(CreateRoadmapDto) {
  @ApiProperty({
    description: 'Updated list of course IDs',
    example: ['course1-id', 'course2-id'],
    required: false,
  })
  @IsArray()
  @IsOptional()
  courseIds?: string[];

  @ApiProperty({
    description: 'User UUID (if you want to reassign the roadmap)',
    example: 'd01e30cc-dc84-4f3b-9542-4d9e02398d55',
    required: false,
  })
  @IsString()
  @IsOptional()
  userUuid?: string;
}
