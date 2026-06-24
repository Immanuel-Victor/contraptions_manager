import { Hono } from "hono";

export class App {
  constructor() {}

  static setup() {
    const app = new Hono();

    app.get("/", (context) => context.text("Hello World!"));

    return app;
  }
}
