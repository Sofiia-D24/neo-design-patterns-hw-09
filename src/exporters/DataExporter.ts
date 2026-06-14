import { UserData } from "../data/UserData";

export abstract class DataExporter {
  protected users: UserData[] = [];
  protected result: string = "";

  async load(): Promise<void> {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await response.json();
    this.users = data;
  }

  transform(): void {
    this.users = this.users
      .map((user) => ({
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }

  protected beforeRender(): void {}

  protected abstract render(): void;

  protected afterRender(): void {}

  protected abstract save(): Promise<void>;

  async export(): Promise<void> {
    await this.load();
    this.transform();
    this.beforeRender();
    this.render();
    this.afterRender();
    await this.save();
  }
}
