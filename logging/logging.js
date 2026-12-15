// colors for the console output (made by ChatGPT)
const colors = {
    reset: "\x1b[0m",
    red: "\x1b[31m",
    orange: "\x1b[38;5;208m",
    yellow: "\x1b[33m",
    green: "\x1b[32m",
    blue: "\x1b[34m",
    magenta: "\x1b[35m",
    cyan: "\x1b[36m",
    bold: "\x1b[1m",
};

/**
 * @param {string} str log message
 */
export function ok(str) {
    console.log(colors.green, `[OK] ${str}`, colors.reset)
}

/**
 * @param {string} str log message
 */
export function warning(str) {
    console.log(colors.orange, `[WARNING] ${str}`, colors.reset)
}

/**
 * @param {string} str log message
 */
export function error(str) {
    console.log(colors.red, `[ERROR] ${str}`, colors.reset)
}