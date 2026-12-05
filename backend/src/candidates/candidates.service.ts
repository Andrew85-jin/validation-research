
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Candidate } from './candidate.entity';
import { CreateCandidateDto } from './dto/create-candidate.dto';
import { UpdateCandidateDto } from './dto/update-candidate.dto';

@Injectable()
export class CandidatesService {
  constructor(
    @InjectRepository(Candidate)
    private readonly candidateRepository: Repository<Candidate>,
  ) {}

  private async ensureEmailIsUnique(
    email: string,
    excludeId?: number,
  ): Promise<void> {
    const existingCandidate = await this.candidateRepository.findOne({
      where: { email },
    });

    if (existingCandidate && existingCandidate.id !== excludeId) {
      throw new ConflictException(
        'Candidate with this email already exists',
      );
    }
  }

  async create(dto: CreateCandidateDto): Promise<Candidate> {
    await this.ensureEmailIsUnique(dto.email);

    const candidate = this.candidateRepository.create(dto);

    return this.candidateRepository.save(candidate);
  }

  async findAll(): Promise<Candidate[]> {
    return this.candidateRepository.find({
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Candidate> {
    const candidate = await this.candidateRepository.findOne({
      where: { id },
    });

    if (!candidate) {
      throw new NotFoundException('Candidate not found');
    }

    return candidate;
  }

  async update(
    id: number,
    dto: UpdateCandidateDto,
  ): Promise<Candidate> {
    const candidate = await this.findOne(id);

    if (dto.email && dto.email !== candidate.email) {
      await this.ensureEmailIsUnique(dto.email, id);
    }

    Object.assign(candidate, dto);

    return this.candidateRepository.save(candidate);
  }

  async remove(id: number): Promise<void> {
    const candidate = await this.findOne(id);

    await this.candidateRepository.remove(candidate);
  }

  async removeAll(): Promise<void> {
    await this.candidateRepository.query(
      'TRUNCATE TABLE "candidates" RESTART IDENTITY',
    );
  }
}
