/**
 * @returns {boolean}
 */
export async function verbose() {
    const args = process.argv.slice(2) // ChatGPT
    let verboseEnabled = false;
    if (args.includes("--verbose")) {
        verboseEnabled = true;
        return verboseEnabled
    } // ChatGPT end
    else {
        return false;
    }
}