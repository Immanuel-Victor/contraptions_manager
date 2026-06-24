import { describe, expect, test } from 'vitest'
import {App} from './App'

describe("App.ts", () => {
    test("App route returns 'Hello World'", async () => {
        const app = App.setup()
        const response = await app.request('/');

        expect(response.status).toBe(200);
        expect(await response.text()).toBe('Hello World!')
    })
})