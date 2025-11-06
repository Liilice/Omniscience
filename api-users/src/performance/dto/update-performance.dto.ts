import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreatePerformanceDto } from './create-performance.dto';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdatePerformanceDto extends PartialType(CreatePerformanceDto) {
  @ApiProperty({ description: 'domain name', example: 'Natural Science' })
  @IsString()
  @IsOptional()
  domainName: string;

  @ApiProperty({ description: 'domain id', example: 'uuid' })
  @IsString()
  @IsOptional()
  domainId: string;

  @ApiProperty({ description: 'Score Obtained', example: '0' })
  @IsNumber()
  @IsOptional()
  scoreObtained: number;
}
