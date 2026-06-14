import { DataExporter } from "./DataExporter";
import { writeFileSync } from "fs";

export class XmlExporter extends DataExporter {
  protected render(): void {
    const usersXml = this.users
      .map(
        (u) => `  <user>
    <id>${u.id}</id>
    <name>${u.name}</name>
    <email>${u.email}</email>
    <phone>${u.phone}</phone>
  </user>`,
      )
      .join("\n");

    this.result = `<?xml version="1.0" encoding="UTF-8"?>\n<users>\n${usersXml}\n</users>`;
  }

  protected afterRender(): void {
    this.result += `\n<!-- Експорт згенеровано: ${new Date().toISOString()} -->`;
  }

  protected async save(): Promise<void> {
    writeFileSync("users.xml", this.result, "utf-8");
    console.log("users.xml created");
  }
}
