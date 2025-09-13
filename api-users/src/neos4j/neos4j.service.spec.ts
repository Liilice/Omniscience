import { Test, TestingModule } from '@nestjs/testing';
import { Neos4jService } from './neos4j.service';

describe('Neos4jService', () => {
  let service: Neos4jService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [Neos4jService],
    }).compile();

    service = module.get<Neos4jService>(Neos4jService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
