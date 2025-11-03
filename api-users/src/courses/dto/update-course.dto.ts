import { ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import {
  IsBoolean,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { RoadmapState } from 'src/enum/roadmap-state.enum';
import { CreateCourseDto } from './create-course.dto';

export class UpdateCourseDto extends PartialType(CreateCourseDto) {
  @ApiPropertyOptional({ description: 'Course id', example: '1' })
  @IsString()
  @IsOptional()
  courseId?: string;

  @ApiPropertyOptional({ description: 'State', example: 'IN_PROGRESS' })
  @IsEnum(RoadmapState)
  @IsOptional()
  state?: RoadmapState;

  @ApiPropertyOptional({ description: 'Percent', example: '0' })
  @IsNumber()
  @IsOptional()
  percent?: number;

  @ApiPropertyOptional({ description: 'scoreObtained', example: '0' })
  @IsNumber()
  @IsOptional()
  scoreObtained?: number;

  @ApiPropertyOptional({ description: 'Saved ?', example: false })
  @IsBoolean()
  @IsOptional()
  saved?: boolean;

  @ApiPropertyOptional({ description: 'Roadmap position', example: 1 })
  @IsNumber()
  @IsOptional()
  position?: number;
}
