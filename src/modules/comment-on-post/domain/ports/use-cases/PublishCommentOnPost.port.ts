export interface PublishCommentOnPostInput {
  postId: string;
  commenterId: string;
  content: string;
}

export interface PublishCommentOnPostPort {
  execute(input: PublishCommentOnPostInput): Promise<void>;
}
