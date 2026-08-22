export function createPorterSessionId(): string {
    const alphabet =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

    let result = "";

    for (let i = 0; i < 5; i++) {
        result += alphabet[Math.floor(Math.random() * alphabet.length)];
    }

    return result;
}
