import { randomUUID as randomUUID4 } from "crypto";
import { ConstructableThis, ValueObject } from "./ValueObject";

export abstract class UniqueEntityId<
  T extends UniqueEntityId<T, V>,
  V
> extends ValueObject<T, V> {
  public static createNew<T extends UniqueEntityId<T, V>, V>(
    this: ConstructableThis<T, V>
  ): T {
    const idValue = randomUUID4() as V;
    return new this(idValue) as T;
  }

  public static createExisting<T extends UniqueEntityId<T, V>, V>(
    this: ConstructableThis<T, V>,
    value: V
  ): T {
    return new this(value);
  }
}
