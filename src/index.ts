import { type Env, loadConfig } from "./config.ts";
import { fetchDisplayName, updateDisplayName } from "./mastodon.ts";
import { calculateBreakInfo } from "./util/calculateBreakInfo.ts";
import { formatDisplayName } from "./util/formatDisplayName.ts";

export default {
    async scheduled(_controller: unknown, env: Env): Promise<void> {
        const config = loadConfig(env);
        const breakInfo = calculateBreakInfo({
            name: config.OYASUMI_NAME,
            start: config.OYASUMI_START,
            end: config.OYASUMI_END,
        });
        console.log(breakInfo);

        const displayName = formatDisplayName(breakInfo, await fetchDisplayName(config));
        if (displayName === null) {
            console.log("休みが始まっていないため、表示名を更新しません");
            return;
        }
        await updateDisplayName(config, displayName);
    },
};
