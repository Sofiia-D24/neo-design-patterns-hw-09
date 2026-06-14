import { readFileSync } from "fs";
import { UserData } from "../data/UserData";

export class XmlIterator implements Iterable<UserData> {
  private users: UserData[] = [];

  constructor(filePath: string) {
    const content = readFileSync(filePath, "utf-8");
    const userBlocks = content.match(/<user>([\s\S]*?)<\/user>/g) || [];

    this.users = userBlocks.map((block) => {
      const id = Number(block.match(/<id>(.*?)<\/id>/)?.[1]);
      const name = block.match(/<name>(.*?)<\/name>/)?.[1] || "";
      const email = block.match(/<email>(.*?)<\/email>/)?.[1] || "";
      const phone = block.match(/<phone>(.*?)<\/phone>/)?.[1] || "";
      return { id, name, email, phone };
    });
  }

  [Symbol.iterator](): Iterator<UserData> {
    let index = 0;
    const users = this.users;
    return {
      next(): IteratorResult<UserData> {
        if (index < users.length) {
          return { value: users[index++], done: false };
        }
        return { value: undefined as any, done: true };
      },
    };
  }
}
