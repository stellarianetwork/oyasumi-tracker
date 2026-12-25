import { deepStrictEqual } from "node:assert/strict";
import { type TestContext, test } from "node:test";

import worker from "./index.ts";

/**
 * 指定した日時に実行し、Mastodonに送ったリクエストのメソッドを返す
 */
async function requestsAt(t: TestContext, now: string): Promise<string[]> {
    t.mock.timers.enable({ apis: ["Date"], now: new Date(now) });
    const { mock } = t.mock.method(globalThis, "fetch", () =>
        Promise.resolve(Response.json({ display_name: "夏休み 残0時間 (0%) \uFEFF:a:" })),
    );

    await worker.scheduled(undefined, {
        OYASUMI_NAME: "夏休み",
        OYASUMI_START: "2023-09-01T00:00:00+09:00",
        OYASUMI_END: "2023-09-01T10:00:00+09:00",
        MASTODON_HOST: "https://mastodon.example",
        MASTODON_TOKEN: "token",
    });

    return mock.calls.map((call) => call.arguments[1]?.method ?? "GET");
}

test("scheduled does not access Mastodon before the break starts", async (t) => {
    deepStrictEqual(await requestsAt(t, "2023-08-31T23:59:00+09:00"), []);
});

test("scheduled updates the display name during the break", async (t) => {
    deepStrictEqual(await requestsAt(t, "2023-09-01T05:00:00+09:00"), ["GET", "PATCH"]);
});

test("scheduled updates the display name within a day after the break ends", async (t) => {
    deepStrictEqual(await requestsAt(t, "2023-09-02T09:59:00+09:00"), ["GET", "PATCH"]);
});

test("scheduled does not access Mastodon once a day has passed since the break ended", async (t) => {
    deepStrictEqual(await requestsAt(t, "2023-09-02T10:01:00+09:00"), []);
});
