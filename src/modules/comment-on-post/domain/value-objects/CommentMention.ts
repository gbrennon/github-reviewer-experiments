export class CommentMention {
  public constructor(public readonly value: string) {
    if (value.length < 1) {
      throw new Error("Comment mention must be at least 1 character long");
    }
  }
}
