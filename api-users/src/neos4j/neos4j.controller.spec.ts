import { Test, TestingModule } from '@nestjs/testing';
import { Neos4jController } from './neos4j.controller';
import { Neos4jService } from './neos4j.service';

describe('Neos4jController', () => {
  let controller: Neos4jController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [Neos4jController],
      providers: [Neos4jService],
    }).compile();

    controller = module.get<Neos4jController>(Neos4jController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
