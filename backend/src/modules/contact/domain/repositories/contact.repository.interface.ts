import { Contact } from '../entities/contact.entity';

export interface IContactRepository {
  save(contact: Contact): Promise<Contact>;
  findById(id: string): Promise<Contact | null>;
  findAll(): Promise<Contact[]>;
  delete(id: string): Promise<void>;
}
