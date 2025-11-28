import { Email } from '../value-objects/email.value-object';
import { Phone } from '../value-objects/phone.value-object';

export class Contact {
  private id: string;
  private name: string;
  private phone: Phone;
  private email: Email;
  private createdAt: Date;
  private updatedAt: Date;

  private constructor(
    id: string,
    name: string,
    phone: Phone,
    email: Email,
    createdAt: Date,
    updatedAt: Date,
  ) {
    this.id = id;
    this.name = name;
    this.phone = phone;
    this.email = email;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  static create(
    name: string,
    phone: string,
    email: string,
  ): Contact {
    if (!name || name.trim().length === 0) {
      throw new Error('Name is required');
    }

    return new Contact(
      crypto.randomUUID(),
      name.trim(),
      new Phone(phone),
      new Email(email),
      new Date(),
      new Date(),
    );
  }

  static reconstitute(
    id: string,
    name: string,
    phone: string,
    email: string,
    createdAt: Date,
    updatedAt: Date,
  ): Contact {
    return new Contact(
      id,
      name,
      new Phone(phone),
      new Email(email),
      createdAt,
      updatedAt,
    );
  }

  getId(): string {
    return this.id;
  }

  getName(): string {
    return this.name;
  }

  getPhone(): Phone {
    return this.phone;
  }

  getEmail(): Email {
    return this.email;
  }

  getCreatedAt(): Date {
    return this.createdAt;
  }

  getUpdatedAt(): Date {
    return this.updatedAt;
  }

  updateName(name: string): void {
    if (!name || name.trim().length === 0) {
      throw new Error('Name is required');
    }
    this.name = name.trim();
    this.updatedAt = new Date();
  }

  updatePhone(phone: string): void {
    this.phone = new Phone(phone);
    this.updatedAt = new Date();
  }

  updateEmail(email: string): void {
    this.email = new Email(email);
    this.updatedAt = new Date();
  }
}
