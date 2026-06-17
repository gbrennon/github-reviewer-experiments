export class PostId {
  public constructor(public readonly value: string) {
    if (!value) {
      throw new Error("PostId value cannot be empty");
    }
  }
}
