import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreatePerformanceDto {
  @ApiProperty({ description: 'domain name', example: 'Natural Science' })
  @IsString()
  @IsNotEmpty()
  readonly domainName: string;

  @ApiProperty({ description: 'domain id', example: '23487-dfghbj67-bvhgvhjb' })
  @IsString()
  @IsNotEmpty()
  readonly domainId: string;

  @ApiProperty({ description: 'Score Obtained', example: '0' })
  @IsNumber()
  @IsNotEmpty()
  readonly scoreObtained: number;
}
