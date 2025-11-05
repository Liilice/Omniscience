import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateHistoryDto {
//   @ApiProperty({
//     description: 'User UUID',
//     example: 'd01e30cc-dc84-4f3b-9542-4d9e02398d55',
//   })
//   @IsString()
//   @IsNotEmpty()
//   readonly userUuid: string;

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
}
