export interface ConstructableThis<T extends ValueObject<T, V>, V> {
  new (value: V): T;
}

export abstract class ValueObject<T extends ValueObject<T, V>, V> {
  protected readonly _value: V;

  protected constructor(value: V) {
    this.validatePrimitiveAndRaiseError(value);
    this._value = value;
  }

  get value(): V {
    return this._value;
  }

  protected abstract validatePrimitiveAndRaiseError(value: V): void;

  public equals(vo?: ValueObject<T, V>): boolean {
    if (vo === null || vo === undefined) {
      return false;
    }
    if (vo._value === undefined || vo._value === null) {
      return false;
    }
    return this._value === vo._value;
  }

  public static fromValue<T extends ValueObject<T, V>, V>(
    this: ConstructableThis<T, V>,
    value: V
  ): T {
    return new this(value) as T;
  }
}
