import { Inject, Injectable } from '@nestjs/common';
import type { IContactRepository } from '../../domain/repositories/contact.repository.interface';
import { CONTACT_REPOSITORY_TOKEN } from '../../domain/repositories/contact.repository.token';
import { ContactResponseDto } from '../dtos/contact-response.dto';

@Injectable()
export class GetAllContactsUseCase {
  constructor(
    @Inject(CONTACT_REPOSITORY_TOKEN)
    private readonly contactRepository: IContactRepository,
  ) {}

  async execute(): Promise<ContactResponseDto[]> {
    const contacts = await this.contactRepository.findAll();

    return contacts.map(
      (contact) =>
        new ContactResponseDto(
          contact.getId(),
          contact.getName(),
          contact.getPhone().getValue(),
          contact.getEmail().getValue(),
          contact.getCreatedAt(),
          contact.getUpdatedAt(),
        ),
    );
  }
}
