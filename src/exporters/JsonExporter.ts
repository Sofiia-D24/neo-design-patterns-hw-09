import { DataExporter } from "./DataExporter";
import { writeFileSync } from "fs";

export class JsonExporter extends DataExporter {
  protected render(): void {
    this.result = JSON.stringify(this.users, null, 2);
  }

  protected async save(): Promise<void> {
    writeFileSync("users.json", this.result, "utf-8");
    console.log("users.json created");
  }
}
