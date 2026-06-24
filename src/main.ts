import { serve } from "@hono/node-server";
import type { AddressInfo } from "node:net";
import { App } from "./app/App.js";

class Main {
    static run() {
        const app = App.setup();

        serve(app,(info: AddressInfo) => {
            console.log(`Listening on port: ${info.port}`)
        })
    }
}

Main.run()