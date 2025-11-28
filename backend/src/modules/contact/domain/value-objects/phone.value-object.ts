export class Phone {
  private readonly value: string;

  constructor(phone: string) {
    this.validate(phone);
    this.value = phone.trim();
  }

  private validate(phone: string): void {
    const phoneRegex = /^\+?[\d\s\-()]+$/;
    if (!phoneRegex.test(phone)) {
      throw new Error('Invalid phone number format');
    }
    if (phone.length < 7) {
      throw new Error('Phone number is too short');
    }
  }

  getValue(): string {
    return this.value;
  }

  equals(other: Phone): boolean {
    return this.value === other.value;
  }
}
