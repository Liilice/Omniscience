import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { RoadmapState } from 'src/enum/roadmap-state.enum';

export class CreateCourseDto {
  @ApiProperty({ description: 'Course id', example: '1' })
  @IsString()
  @IsNotEmpty()
  readonly courseId: string;

  @ApiProperty({ description: 'State', example: 'IN_PROGRESS' })
  @IsEnum(RoadmapState)
  @IsOptional()
  readonly state: RoadmapState;

  @ApiProperty({ description: 'Percent', example: '0' })
  @IsNumber()
  @IsOptional()
  readonly percent: number;

  @ApiProperty({ description: 'Score Obtained', example: '0' })
  @IsNumber()
  @IsOptional()
  readonly scoreObtained: number;

  @ApiProperty({ description: 'Saved ?', example: 'false' })
  @IsBoolean()
  @IsOptional()
  readonly saved: boolean;
}
