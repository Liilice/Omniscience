import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Req,
} from '@nestjs/common';
import { PerformanceService } from './performance.service';
import { CreatePerformanceDto } from './dto/create-performance.dto';
import { UpdatePerformanceDto } from './dto/update-performance.dto';
import { AuthGuard } from 'src/auth/auth.guard';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('performance')
export class PerformanceController {
  constructor(private readonly performanceService: PerformanceService) {}

  @Post()
  create(@Body() createPerformanceDto: CreatePerformanceDto) {
    return this.performanceService.create(createPerformanceDto);
  }

  @Get()
  findAll() {
    return this.performanceService.findAll();
  }

  @UseGuards(AuthGuard)
  @ApiBearerAuth('access-token')
  @Get('userPerfomances')
  findOne(@Req() req: any) {
    const userUid = req.user.sub;
    return this.performanceService.findUserPerf(userUid);
  }

  // @Patch(':id')
  // update(
  //   @Param('id') id: string,
  //   @Body() updatePerformanceDto: UpdatePerformanceDto,
  // ) {
  //   return this.performanceService.update(id, updatePerformanceDto);
  // }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.performanceService.remove(id);
  }
}
