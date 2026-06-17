export class UUID4Validator {
  public isValid(value: string): boolean {
    const uuid4Regex =
      /^[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-4[a-fA-F0-9]{3}-[8|9|aA|bB][a-fA-F0-9]{3}-[a-fA-F0-9]{12}$/;
    return uuid4Regex.test(value);
  }
}
