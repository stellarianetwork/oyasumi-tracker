export interface Env {
    OYASUMI_NAME?: string;
    OYASUMI_START?: string;
    OYASUMI_END?: string;
    MASTODON_HOST?: string;
    MASTODON_TOKEN?: string;
}

export type Config = ReturnType<typeof loadConfig>;

function requireEnv(env: Env, key: keyof Env): string {
    const value = env[key];
    if (!value) {
        throw new Error(`Environment variable ${key} is not set`);
    }
    return value;
}

export function loadConfig(env: Env) {
    return {
        OYASUMI_NAME: requireEnv(env, "OYASUMI_NAME"),
        OYASUMI_START: new Date(requireEnv(env, "OYASUMI_START")),
        OYASUMI_END: new Date(requireEnv(env, "OYASUMI_END")),
        MASTODON_HOST: requireEnv(env, "MASTODON_HOST"),
        MASTODON_TOKEN: requireEnv(env, "MASTODON_TOKEN"),
    };
}
