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
