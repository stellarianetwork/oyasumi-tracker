function requireEnv(key: string): string {
    const value = process.env[key];
    if (!value) {
        throw new Error(`Environment variable ${key} is not set`);
    }
    return value;
}

export const config = {
    OYASUMI_NAME: requireEnv("OYASUMI_NAME"),
    OYASUMI_START: new Date(requireEnv("OYASUMI_START")),
    OYASUMI_END: new Date(requireEnv("OYASUMI_END")),
    MASTODON_HOST: requireEnv("MASTODON_HOST"),
    MASTODON_TOKEN: requireEnv("MASTODON_TOKEN"),
} as const;
