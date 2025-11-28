import { Injectable } from '@nestjs/common';
import { Contact } from '../domain/entities/contact.entity';
import { IContactRepository } from '../domain/repositories/contact.repository.interface';
import { PrismaService } from './prisma.service';

@Injectable()
export class ContactRepository implements IContactRepository {
  constructor(private readonly prisma: PrismaService) {}

  async save(contact: Contact): Promise<Contact> {
    const data = {
      id: contact.getId(),
      name: contact.getName(),
      phone: contact.getPhone().getValue(),
      email: contact.getEmail().getValue(),
      createdAt: contact.getCreatedAt(),
      updatedAt: contact.getUpdatedAt(),
    };

    const savedContact = await this.prisma.contact.create({ data });

    return Contact.reconstitute(
      savedContact.id,
      savedContact.name,
      savedContact.phone,
      savedContact.email,
      savedContact.createdAt,
      savedContact.updatedAt,
    );
  }

  async findById(id: string): Promise<Contact | null> {
    const contact = await this.prisma.contact.findUnique({ where: { id } });

    if (!contact) {
      return null;
    }

    return Contact.reconstitute(
      contact.id,
      contact.name,
      contact.phone,
      contact.email,
      contact.createdAt,
      contact.updatedAt,
    );
  }

  async findAll(): Promise<Contact[]> {
    const contacts = await this.prisma.contact.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return contacts.map((contact) =>
      Contact.reconstitute(
        contact.id,
        contact.name,
        contact.phone,
        contact.email,
        contact.createdAt,
        contact.updatedAt,
      ),
    );
  }

  async delete(id: string): Promise<void> {
    await this.prisma.contact.delete({ where: { id } });
  }
}
