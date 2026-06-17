import { CommentMention } from "./CommentMention";

export class CommentContent {
  public readonly text: string;
  public readonly mentions: CommentMention[];

  public constructor(text: string, mentions: CommentMention[]) {
    if (text.length < 1) {
      throw new Error("Comment content must be at least 1 character long");
    }

    this.text = text;
    this.mentions = mentions;
  }

  public static create(text: string): CommentContent {
    const mentions = this.extractMentions(text);
    return new CommentContent(text, mentions);
  }

  private static extractMentions(text: string): CommentMention[] {
    const mentions = text.match(/@[a-zA-Z0-9]+/g);
    if (!mentions) {
      return [];
    }

    return mentions.map((mention) => new CommentMention(mention));
  }
}
