import { Injectable } from '@nestjs/common';

@Injectable()
export class Neos4jService {

  findAll() {
    return `This action returns all neos4j`;
  }

  findOne(id: number) {
    return `This action returns a #${id} neos4j`;
  }

}
