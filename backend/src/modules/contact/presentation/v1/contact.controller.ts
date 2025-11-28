import {
  Body,
  Controller,
  Get,
  Post,
  HttpCode,
  HttpStatus,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { CreateContactDto } from '../../application/dtos/create-contact.dto';
import { ContactResponseDto } from '../../application/dtos/contact-response.dto';
import { CreateContactUseCase } from '../../application/use-cases/create-contact.use-case';
import { GetAllContactsUseCase } from '../../application/use-cases/get-all-contacts.use-case';

@Controller({ path: 'contacts', version: '1' })
export class ContactControllerV1 {
  constructor(
    private readonly createContactUseCase: CreateContactUseCase,
    private readonly getAllContactsUseCase: GetAllContactsUseCase,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
  async create(
    @Body() createContactDto: CreateContactDto,
  ): Promise<ContactResponseDto> {
    return this.createContactUseCase.execute(createContactDto);
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  async findAll(): Promise<ContactResponseDto[]> {
    return this.getAllContactsUseCase.execute();
  }
}
