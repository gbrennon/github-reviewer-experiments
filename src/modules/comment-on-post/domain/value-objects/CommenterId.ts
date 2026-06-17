export class CommenterId {
  public constructor(public readonly value: string) {
    if (!value) {
      throw new Error("CommenterId value cannot be empty");
    }
  }
}
