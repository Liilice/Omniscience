import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateHistoryDto {
  @ApiProperty({ description: 'Topic id', example: '1234-45FHB-VGH4' })
  @IsString()
  @IsNotEmpty()
  readonly topicId: string; 

  @ApiProperty({ description: 'Topic title', example: 'Natural Science' })
  @IsString()
  @IsNotEmpty()
  readonly topicTitle: string;

  @ApiProperty({ description: 'Score Obtained', example: '0' })
  @IsNumber()
  @IsNotEmpty()
  readonly scoreObtained: number;

  @ApiProperty({ description: 'Score Total', example: '0' })
  @IsNumber()
  @IsNotEmpty()
  readonly totalScore: number;

}
