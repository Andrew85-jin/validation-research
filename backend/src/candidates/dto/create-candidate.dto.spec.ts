import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { CreateCandidateDto } from './create-candidate.dto';

describe('CreateCandidateDto', () => {
  it('should accept valid candidate data', async () => {
    const dto = plainToInstance(CreateCandidateDto, {
      firstName: 'Andrew',
      lastName: 'Test',
      email: 'andrew@example.com',
      phone: '+380123456789',
    });

    const errors = await validate(dto);

    expect(errors).toHaveLength(0);
  });

  it('should reject firstName shorter than 2 characters', async () => {
    const dto = plainToInstance(CreateCandidateDto, {
      firstName: 'A',
      lastName: 'Test',
      email: 'andrew@example.com',
    });

    const errors = await validate(dto);

    expect(errors.some((error) => error.property === 'firstName')).toBe(true);
  });

  it('should reject firstName longer than 50 characters', async () => {
    const dto = plainToInstance(CreateCandidateDto, {
      firstName: 'A'.repeat(51),
      lastName: 'Test',
      email: 'andrew@example.com',
    });

    const errors = await validate(dto);

    expect(errors.some((error) => error.property === 'firstName')).toBe(true);
  });

  it('should reject invalid email', async () => {
    const dto = plainToInstance(CreateCandidateDto, {
      firstName: 'Andrew',
      lastName: 'Test',
      email: 'invalid-email',
    });

    const errors = await validate(dto);

    expect(errors.some((error) => error.property === 'email')).toBe(true);
  });

  it('should reject invalid phone number', async () => {
    const dto = plainToInstance(CreateCandidateDto, {
      firstName: 'Andrew',
      lastName: 'Test',
      email: 'andrew@example.com',
      phone: 'abcdefg',
    });

    const errors = await validate(dto);

    expect(errors.some((error) => error.property === 'phone')).toBe(true);
  });

  it('should trim whitespace from input fields', async () => {
    const dto = plainToInstance(CreateCandidateDto, {
      firstName: '  Andrew  ',
      lastName: '  Test  ',
      email: '  andrew@example.com  ',
      phone: '  +380123456789  ',
    });

    const errors = await validate(dto);

    expect(errors).toHaveLength(0);
    expect(dto.firstName).toBe('Andrew');
    expect(dto.lastName).toBe('Test');
    expect(dto.email).toBe('andrew@example.com');
    expect(dto.phone).toBe('+380123456789');
  });
});
