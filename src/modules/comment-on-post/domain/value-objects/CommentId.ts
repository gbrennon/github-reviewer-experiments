import { randomUUID } from "crypto";

export class CommentId {
  public constructor(public readonly value: string) {
    if (!value) {
      throw new Error("CommentId value cannot be empty");
    }
  }

  public static makeNewId(): CommentId {
    return new CommentId(randomUUID());
  }
}
