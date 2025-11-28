import { Inject, Injectable } from '@nestjs/common';
import { Contact } from '../../domain/entities/contact.entity';
import type { IContactRepository } from '../../domain/repositories/contact.repository.interface';
import { CONTACT_REPOSITORY_TOKEN } from '../../domain/repositories/contact.repository.token';
import { CreateContactDto } from '../dtos/create-contact.dto';
import { ContactResponseDto } from '../dtos/contact-response.dto';

@Injectable()
export class CreateContactUseCase {
  constructor(
    @Inject(CONTACT_REPOSITORY_TOKEN)
    private readonly contactRepository: IContactRepository,
  ) {}

  async execute(dto: CreateContactDto): Promise<ContactResponseDto> {
    // Create domain entity
    const contact = Contact.create(dto.name, dto.phone, dto.email);

    // Persist through repository
    const savedContact = await this.contactRepository.save(contact);

    // Map to response DTO
    return new ContactResponseDto(
      savedContact.getId(),
      savedContact.getName(),
      savedContact.getPhone().getValue(),
      savedContact.getEmail().getValue(),
      savedContact.getCreatedAt(),
      savedContact.getUpdatedAt(),
    );
  }
}
