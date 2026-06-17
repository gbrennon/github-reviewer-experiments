import { CommentContent } from "../value-objects/CommentContent";
import { CommenterId } from "../value-objects/CommenterId";
import { CommentId } from "../value-objects/CommentId";
import { CommentMention } from "../value-objects/CommentMention";
import { PostId } from "../value-objects/PostId";

export class Comment {
  public constructor(
    public readonly id: CommentId,
    public readonly content: CommentContent,
    public readonly commenterId: CommenterId,
    public readonly postId: PostId,
    public readonly commentedAt: Date
  ) {}

  public get mentions(): CommentMention[] {
    return this.content.mentions;
  }

  public get text(): string {
    return this.content.text;
  }

  public static makeNewComment(props: {
    content: string;
    commenterId: string;
    postId: string;
  }): Comment {
    const content = CommentContent.create(props.content);
    const commenterId = new CommenterId(props.commenterId);
    const postId = new PostId(props.postId);
    const commentId = CommentId.makeNewId();
    const commentedAt = new Date();
    return new Comment(commentId, content, commenterId, postId, commentedAt);
  }
}
