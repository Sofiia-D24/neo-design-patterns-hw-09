import { DataExporter } from "./DataExporter";
import { writeFileSync } from "fs";

export class CsvExporter extends DataExporter {
  protected render(): void {
    const header = "id,name,email,phone";
    const rows = this.users.map(
      (u) => `${u.id},${u.name},${u.email},${u.phone}`,
    );
    this.result = [header, ...rows].join("\n");
  }

  protected async save(): Promise<void> {
    writeFileSync("users.csv", this.result, "utf-8");
    console.log("users.csv created");
  }
}
