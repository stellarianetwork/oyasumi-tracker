import { type Env, loadConfig } from "./config.ts";
import { fetchDisplayName, updateDisplayName } from "./mastodon.ts";
import { calculateBreakInfo } from "./util/calculateBreakInfo.ts";
import { formatDisplayName } from "./util/formatDisplayName.ts";

const oneDay = 24 * 60 * 60 * 1000;

export default {
    async scheduled(_controller: unknown, env: Env): Promise<void> {
        const config = loadConfig(env);
        const now = new Date();

        // 休みの期間外はMastodonに接続しない。終わってから1日は、表示名を「終了」に変えるために続ける
        if (now < config.OYASUMI_START || now.getTime() > config.OYASUMI_END.getTime() + oneDay) {
            console.log("休みの期間外のため、何もしません");
            return;
        }

        const breakInfo = calculateBreakInfo({
            name: config.OYASUMI_NAME,
            start: config.OYASUMI_START,
            end: config.OYASUMI_END,
            currentDate: now,
        });
        console.log(breakInfo);

        const displayName = formatDisplayName(breakInfo, await fetchDisplayName(config));
        if (displayName === null) {
            console.log("休みが終わっているため、表示名を更新しません");
            return;
        }
        await updateDisplayName(config, displayName);
    },
};
