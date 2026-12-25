import type { BreakInfo } from "./calculateBreakInfo.ts";

const zwnbsp = "\uFEFF";

/**
 * 新しい表示名を組み立てる。現在の表示名に付いている絵文字は引き継ぐ
 * @returns 休みが始まっていない場合はnull
 */
export function formatDisplayName(breakInfo: BreakInfo, currentDisplayName: string): string | null {
    const emoji = currentDisplayName.split(zwnbsp).slice(1).join(zwnbsp);

    if (breakInfo.elapsedPercentage === 100) {
        return `${breakInfo.name} 終了 ${zwnbsp}${emoji}`;
    }

    if (breakInfo.humanReadableRemainingTime === null) {
        return null;
    }

    const remainingPercentage = (100 - breakInfo.elapsedPercentage).toFixed(0);
    return `${breakInfo.name} 残${breakInfo.humanReadableRemainingTime} (${remainingPercentage}%) ${zwnbsp}${emoji}`;
}
