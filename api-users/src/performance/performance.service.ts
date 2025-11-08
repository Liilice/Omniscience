import { Injectable } from '@nestjs/common';
import { CreatePerformanceDto } from './dto/create-performance.dto';
import { UpdatePerformanceDto } from './dto/update-performance.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/users/entities/user.entity';
import { Repository } from 'typeorm';
import { Performance } from './entities/performance.entity';
import { Neos4jService } from 'src/neos4j/neos4j.service';

@Injectable()
export class PerformanceService {
  constructor(
    @InjectRepository(User) private userRepository: Repository<User>,
    @InjectRepository(Performance)
    private perfRepository: Repository<Performance>,
    private readonly neo4jService: Neos4jService,
  ) {}

  async findUserPerf(id: string) {
    const user = await this.userRepository.findOneOrFail({
      where: { id },
      relations: {
        roadmap: { courses: true },
        performances: true,
      },
      select: {
        id: true,
        firstname: true,
        lastname: true,
        email: true,
      },
    });

    const courses = user.roadmap.courses;
    const data = await Promise.all(
      courses.map(async (course) => {
        let neoDomainRes: any = null;
        try {
          neoDomainRes = await this.neo4jService.findDomainById(
            course.courseId,
          );
        } catch (_) {}

        const domainNode =
          neoDomainRes?.domain ??
          neoDomainRes?.record?.get?.('domain') ??
          neoDomainRes?.records?.[0]?.get?.('domain');

        let domainId = domainNode?.properties?.id ?? domainNode?.id ?? null;

        let domainName =
          domainNode?.properties?.title ??
          domainNode?.properties?.name ??
          domainNode?.title ??
          domainNode?.name ??
          '';

        if (!domainId) {
          let courseNode: any = null;
          try {
            courseNode = await this.neo4jService.findById(course.courseId);
          } catch (_) {}

          const courseProps = courseNode?.properties ?? courseNode ?? {};

          domainId = course.courseId;
          domainName =
            courseProps.title ?? courseProps.name ?? domainName ?? '';
        }

        return {
          domainId: String(domainId),
          domainName,
          scoreObtained: Number(course.scoreObtained ?? 0),
        };
      }),
    );

    const groupedMap = new Map<
      string,
      { domainName: string; scoreObtained: number }
    >();

    for (const item of data) {
      const prev = groupedMap.get(item.domainId);
      if (prev) {
        prev.scoreObtained += item.scoreObtained;
      } else {
        groupedMap.set(item.domainId, {
          domainName: item.domainName,
          scoreObtained: item.scoreObtained,
        });
      }
    }

    const grouped = Array.from(groupedMap, ([domainId, v]) => ({
      domainId,
      domainName: v.domainName,
      scoreObtained: Number(v.scoreObtained.toFixed(2)),
    }));

    grouped.forEach(async (domainData: any) => {
      await this.upsert(domainData, user);
    });

    const records = await this.perfRepository.find({
      where: {
        user: { id: user.id },
      },
    });

    return records;
  }

  async upsert(domainData: any, user: User) {
    const existRecord = await this.perfRepository.findOne({
      where: {
        user: { id: user.id },
        domainId: domainData.domainId,
      },
    });
    const payload = {
      user: user,
      domainName: domainData.domainName,
      domainId: domainData.domainId,
      scoreObtained: domainData.scoreObtained,
    };
    if (existRecord) {
      return await this.update(existRecord.id, payload);
    } else {
      return await this.create(payload);
    }
  }

  async create(createPerformanceDto: CreatePerformanceDto) {
    const perf = this.perfRepository.create({ ...createPerformanceDto });
    return await this.perfRepository.save(perf);
  }

  async update(id: string, updatePerformanceDto: UpdatePerformanceDto) {
    const perfRecord = await this.perfRepository.findOneByOrFail({ id });
    const updatePerf = this.perfRepository.merge(
      perfRecord,
      updatePerformanceDto,
    );
    return await this.perfRepository.save(updatePerf);
  }

  async findAll() {
    return await this.perfRepository.find({
      relations: ['user'],
    });
  }

  async remove(id: string) {
    return await this.perfRepository.delete(id);
  }
}
