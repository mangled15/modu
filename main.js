const args = process.argv.slice(2) // ChatGPT

import fs from 'node:fs'
import { ok, warning, error } from './logging/logging.js'
import { fileExists } from './checks/fileExists.js'

ok("Starting...")

let verboseEnabled = false;
if (args.includes("--verbose")) {
    verboseEnabled = true;
    ok("Verbose mode enabled!")
}

/**
 * @param {string} name - Name of the difficulty file (Ex. ExpertPlusStandard.dat)
 * @returns {void} void
*/
export async function setDifficulty(name) {
    if (typeof name === null) {
        error(`>> setDifficulty(${name}) << | Name cannot be null`)
    } else if (verboseEnabled) {
        ok(`setDifficulty(${name}) > if (typeof name === null) | Name is not null`)
    }

    if (typeof name != 'string') {
        error(`>> setDifficulty(${name}) << | Name is not a String`)
        return;
    } else if (verboseEnabled) {
        ok(`setDifficulty(${name}) > if (typeof name != 'string') | Name is a string`)
    }

    if (!await fileExists(`./${name}`)) {
        error(`>> setDifficulty(${name}) << | ${name} cannot be found`)
        return;
    } else if (verboseEnabled) {
        ok(`setDifficulty(${name}) > if (!fileExists('./${name}')) | File exists`)
    }

    ok(`${name} has been found`)
}