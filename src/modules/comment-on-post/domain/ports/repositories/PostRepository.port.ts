import { PostId } from "../../value-objects/PostId";

export interface PostRepository {
  exists(id: PostId): Promise<boolean>;
}
