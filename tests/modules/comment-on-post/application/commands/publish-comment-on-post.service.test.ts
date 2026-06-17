import { CommentRepository } from "../../../../../src/modules/comment-on-post/domain/ports/repositories/CommentRepository.port";
import { CommenterRepository } from "../../../../../src/modules/comment-on-post/domain/ports/repositories/CommenterRepository.port";
import { PublishCommentOnPostService } from "../../../../../src/modules/comment-on-post/application/commands/PublishCommentOnPost.service";

describe("PublishCommentOnPostService", () => {
  let commentRepositoryMock: jest.Mocked<CommentRepository>;
  let commenterRepositoryMock: jest.Mocked<CommenterRepository>;

  describe("execute", () => {
    let publishCommentOnPostService: PublishCommentOnPostService;

    describe("WHEN comment is valid", () => {
      beforeEach(() => {
        commentRepositoryMock = {
          save: jest.fn().mockResolvedValue(undefined),
        } as any;

        commenterRepositoryMock = {
          exists: jest.fn().mockResolvedValue(true),
        } as any;

        publishCommentOnPostService = new PublishCommentOnPostService(
          commentRepositoryMock,
          commenterRepositoryMock
        );
      });

      it("should publish a comment on a post", async () => {
        const input = {
          postId: "postId",
          userId: "userId",
          content: "content",
          createdAt: new Date(),
        };

        await publishCommentOnPostService.execute(input);

        expect(commentRepository.save).toHaveBeenCalledTimes(1);
      });

      it("should throw an error if commenter does not exist", async () => {
        const input = {
          postId: "postId",
          userId: "userId",
          content: "content",
          createdAt: new Date(),
        };

        commenterRepository.exists = jest.fn().mockResolvedValue(false);

        await expect(
          publishCommentOnPostService.execute(input)
        ).rejects.toThrow("Commenter does not exist");
      });
    });
  });
});
