import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class Neos4jService {
  private readonly aiApi: string;

  constructor(private readonly configService: ConfigService) {
    this.aiApi = this.configService.get<string>('NEO_API')!;
  }

  async findTopicById(idsArray: string[]) {
    if (!idsArray || idsArray.length === 0) return [];
    const urls = idsArray.map((id) => `${this.aiApi}/course/${id}`);
    const responses = await Promise.all(urls.map((url) => fetch(url)));
    const courses = await Promise.all(responses.map((res) => res.json()));
    return courses;
  }

  async findById(id: string) {
    const responses = await fetch(`${this.aiApi}/course/${id}`);
    const courses = await responses.json();
    return courses;
  }

  async findDomainById(id: string) {
    const response = await fetch(`${this.aiApi}/domain/of/${id}`);
    const courses = await response.json();
    return courses;
  }
}
