import { strictEqual } from "node:assert/strict";
import { test } from "node:test";

import { calculateBreakInfo } from "./calculateBreakInfo.ts";

test("calculateBreakInfo returns correct values when current date is before start date", () => {
    const start = new Date("2023-09-01T00:00:00");
    const end = new Date("2023-09-01T09:00:00");
    const currentDate = new Date("2023-08-01T00:00:00");

    const breakInfo = calculateBreakInfo({
        name: "夏休み",
        start,
        end,
        currentDate,
    });

    strictEqual(breakInfo.remainingTime, end.getTime() - start.getTime());
    strictEqual(breakInfo.elapsedPercentage, 0);
    strictEqual(breakInfo.humanReadableRemainingTime, null);
});

test("calculateBreakInfo returns correct values when current date is after end date", () => {
    const start = new Date("2023-09-01T00:00:00");
    const end = new Date("2023-09-01T09:00:00");
    const currentDate = new Date("2023-10-01T00:00:00");

    const breakInfo = calculateBreakInfo({
        name: "夏休み",
        start,
        end,
        currentDate,
    });

    strictEqual(breakInfo.remainingTime, 0);
    strictEqual(breakInfo.elapsedPercentage, 100);
    strictEqual(breakInfo.humanReadableRemainingTime, null);
});

test("calculateBreakInfo returns correct values when current date is between start date and end date", () => {
    const start = new Date("2023-09-01T00:00:00");
    const end = new Date("2023-09-01T10:00:00");
    const currentDate = new Date("2023-09-01T05:00:00");

    const breakInfo = calculateBreakInfo({
        name: "夏休み",
        start,
        end,
        currentDate,
    });

    strictEqual(breakInfo.remainingTime, end.getTime() - currentDate.getTime());
    strictEqual(breakInfo.elapsedPercentage, 50);
    strictEqual(breakInfo.humanReadableRemainingTime, "5時間");
});
