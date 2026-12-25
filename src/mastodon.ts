import { config } from "./config.ts";

async function request(path: string, init: RequestInit = {}): Promise<unknown> {
    const response = await fetch(new URL(path, config.MASTODON_HOST), {
        ...init,
        headers: { Authorization: `Bearer ${config.MASTODON_TOKEN}` },
        signal: AbortSignal.timeout(30_000),
    });
    if (!response.ok) {
        throw new Error(`${path} failed: ${response.status.toString()} ${await response.text()}`);
    }
    return response.json();
}

export async function fetchDisplayName(): Promise<string> {
    const account = (await request("/api/v1/accounts/verify_credentials")) as {
        display_name: string;
    };
    return account.display_name;
}

export async function updateDisplayName(displayName: string): Promise<void> {
    await request("/api/v1/accounts/update_credentials", {
        method: "PATCH",
        body: new URLSearchParams({ display_name: displayName }),
    });
}
