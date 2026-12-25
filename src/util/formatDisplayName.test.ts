import { strictEqual } from "node:assert/strict";
import { test } from "node:test";

import { calculateBreakInfo } from "./calculateBreakInfo.ts";
import { formatDisplayName } from "./formatDisplayName.ts";

const currentDisplayName = "前の名前 \uFEFF:a:\uFEFF:b:";

function breakInfoAt(currentDate: string) {
    return calculateBreakInfo({
        name: "夏休み",
        start: new Date("2023-09-01T00:00:00"),
        end: new Date("2023-09-01T10:00:00"),
        currentDate: new Date(currentDate),
    });
}

test("formatDisplayName returns null before the break starts", () => {
    strictEqual(formatDisplayName(breakInfoAt("2023-08-01T00:00:00"), currentDisplayName), null);
});

test("formatDisplayName shows the remaining time and keeps emoji during the break", () => {
    strictEqual(
        formatDisplayName(breakInfoAt("2023-09-01T05:00:00"), currentDisplayName),
        "夏休み 残5時間 (50%) \uFEFF:a:\uFEFF:b:",
    );
});

test("formatDisplayName shows that the break is over and keeps emoji", () => {
    strictEqual(
        formatDisplayName(
            breakInfoAt("2023-10-01T00:00:00"),
            "夏休み 残0時間 (0%) \uFEFF:a:\uFEFF:b:",
        ),
        "夏休み 終了 \uFEFF:a:\uFEFF:b:",
    );
});

test("formatDisplayName returns null after the break if the name was changed by hand", () => {
    strictEqual(formatDisplayName(breakInfoAt("2023-10-01T00:00:00"), currentDisplayName), null);
});
