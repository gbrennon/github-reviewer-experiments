import { CommenterId } from "../../value-objects/CommenterId";

export interface CommenterRepository {
  exists(id: CommenterId): Promise<boolean>;
}
