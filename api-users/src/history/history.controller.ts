import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Req,
  UseGuards,
} from '@nestjs/common';
import { HistoryService } from './history.service';
import { CreateHistoryDto } from './dto/create-history.dto';
import { AuthGuard } from 'src/auth/auth.guard';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('history')
export class HistoryController {
  constructor(private readonly historyService: HistoryService) {}

  @UseGuards(AuthGuard)
  @ApiBearerAuth('access-token')
  @Post()
  create(@Body() createHistoryDto: CreateHistoryDto, @Req() req: any) {
    const userUid = req.user.sub;
    return this.historyService.create(createHistoryDto, userUid);
  }

  @Get()
  findAll() {
    return this.historyService.findAll();
  }

  @UseGuards(AuthGuard)
  @ApiBearerAuth('access-token')
  @Get('userHistories')
  findOne(@Req() req: any) {
    const userUid = req.user.sub;
    return this.historyService.findOne(userUid);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.historyService.remove(id);
  }
}
