import { Comment } from "../../domain/entities/Comment";
import { CommenterRepository } from "../../domain/ports/repositories/CommenterRepository.port";
import { CommentRepository } from "../../domain/ports/repositories/CommentRepository.port";
import {
  PublishCommentOnPostInput,
  PublishCommentOnPostPort,
} from "../../domain/ports/use-cases/PublishCommentOnPost.port";
import { CommenterId } from "../../domain/value-objects/CommenterId";

export class PublishCommentOnPostService implements PublishCommentOnPostPort {
  public constructor(
    private readonly commentRepository: CommentRepository,
    private readonly commenterRepository: CommenterRepository
  ) {}

  public async execute(input: PublishCommentOnPostInput): Promise<void> {
    const comment = await this.inputToComment(input);

    await this.commentRepository.save(comment);
  }

  private async inputToComment(
    input: PublishCommentOnPostInput
  ): Promise<Comment> {
    const comment = Comment.makeNewComment(input);

    const mentions = comment.mentions;

    for (const mention of mentions) {
      const commenterExists = await this.commenterRepository.exists(
        new CommenterId(mention.value)
      );
      if (!commenterExists) {
        throw new Error("Commenter does not exist");
      }
    }

    return comment;
  }
}
//
//
// Comment.ts
//
// import { AggregateRoot } from '../../shared/domain/AggregateRoot';
// import { CommentId } from './CommentId';
// import { PostId } from './PostId';
// import { UserId } from './UserId';
//
// type CommentProps = {
//   postId: PostId;
//   userId: UserId;
//   content: string;
//   createdAt: Date;
// };
//
// export class Comment extends AggregateRoot<CommentProps> {
//   private id: CommentId;
//
//   get postId(): PostId {
//     return this.props.postId;
//   }
//
//   get userId(): UserId {
//     return this.props.userId;
//   }
//
//   get content(): string {
//     return this.props.content;
//   }
//
//   get createdAt(): Date {
//     return this.props.createdAt;
//   }
//
//   public static create(
//     props: CommentProps,
//     id?: CommentId,
//   ): Comment {
//     const comment = new Comment(props, id);
//     return comment;
//   }
//
//   private constructor(
//     props: CommentProps,
//     id?: CommentId,
//   ) {
//     super(props, id);
//     this.id = id || new CommentId();
//   }
// }
// //
// //
