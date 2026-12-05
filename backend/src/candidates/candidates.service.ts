import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Candidate } from './candidate.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCandidateDto } from './dto/create-candidate.dto';
import { UpdateCandidateDto } from './dto/update-candidate.dto';

@Injectable()
export class CandidatesService {
  constructor(
    @InjectRepository(Candidate)
    private readonly candidateRepository: Repository<Candidate>,
  ) {}

  async create(dto: CreateCandidateDto): Promise<Candidate> {
    const existingCandidate = await this.candidateRepository.findOne({
      where: { email: dto.email },
    });

    if (existingCandidate) {
      throw new ConflictException('Candidate with this email already exists');
    }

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

  async update(id: number, dto: UpdateCandidateDto): Promise<Candidate> {
    const candidate = await this.findOne(id);

    if (dto.email && dto.email !== candidate.email) {
      const existingCandidate = await this.candidateRepository.findOne({
        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
        where: { email: dto.email },
      });

      if (existingCandidate) {
        throw new ConflictException('Candidate with this email already exists');
      }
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
