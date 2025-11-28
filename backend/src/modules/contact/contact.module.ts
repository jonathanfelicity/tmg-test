import { Module } from '@nestjs/common';
import { ContactControllerV1 } from './presentation/v1/contact.controller';
import { CreateContactUseCase } from './application/use-cases/create-contact.use-case';
import { GetAllContactsUseCase } from './application/use-cases/get-all-contacts.use-case';
import { ContactRepository } from './infrastructure/contact.repository';
import { PrismaService } from './infrastructure/prisma.service';
import { CONTACT_REPOSITORY_TOKEN } from './domain/repositories/contact.repository.token';

@Module({
  controllers: [ContactControllerV1],
  providers: [
    PrismaService,
    {
      provide: CONTACT_REPOSITORY_TOKEN,
      useClass: ContactRepository,
    },
    CreateContactUseCase,
    GetAllContactsUseCase,
  ],
  exports: [PrismaService],
})
export class ContactModule {}
