import { config } from "./config.ts";
import { fetchDisplayName, updateDisplayName } from "./mastodon.ts";
import { calculateBreakInfo } from "./util/calculateBreakInfo.ts";
import { formatDisplayName } from "./util/formatDisplayName.ts";

const breakInfo = calculateBreakInfo({
    name: config.OYASUMI_NAME,
    start: config.OYASUMI_START,
    end: config.OYASUMI_END,
});
console.log(breakInfo);

const displayName = formatDisplayName(breakInfo, await fetchDisplayName());
if (displayName === null) {
    console.log("休みが始まっていないため、表示名を更新しません");
} else {
    await updateDisplayName(displayName);
}
