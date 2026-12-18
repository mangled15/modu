import fs from 'node:fs'

import { ok, warning, error } from '../logging/logging.js'
import { verbose } from '../logging/verbose.js'

import { fileExists } from '../checks/fileExists.js'
import { infoExists } from '../info/infoExists.js'

let verboseEnabled = await verbose()

/**
 * @param {string} name - Name of the difficulty file (Ex. ExpertPlusStandard.dat)
 * @returns {void} void
*/
export function setDifficulty(name) {
    if (infoExists()) {
        if (verbose()) {
            ok("Info.dat has been found")
        }
    } else {
        error("Cannot find Info.dat (setDifficulty.js)")
        return;
    }

    if (typeof name === null || typeof name === undefined || !name) {
        error(`>> setDifficulty(${name}) << | Name cannot be null/undefined`)
        return null;
    } else if (verboseEnabled) {
        ok(`setDifficulty(${name}) > if (typeof name === null) | Name is not null`)
    }

    if (typeof name != 'string') {
        error(`>> setDifficulty(${name}) << | Name is not a String`)
        return null;
    } else if (verboseEnabled) {
        ok(`setDifficulty(${name}) > if (typeof name != 'string') | Name is a string`)
    }

    if (!fileExists(`./${name}`)) {
        error(`>> setDifficulty(${name}) << | ${name} cannot be found`)
        return null;
    } else if (verboseEnabled) {
        ok(`setDifficulty(${name}) > if (!fileExists('./${name}')) | File exists`)
    }

    if (verbose()) {
        ok(`${name} has been found`)
    }

    try {
        fs.writeFileSync(
            './moduConfig.json',
            JSON.stringify({
                "difficulty": name
            }, null, 2),
            'utf8'
        )
    } catch (err) {
        error("Cannot write to './moduConfig.json'")
        error(`Full error:\n${err}`)
    }

    try {
        fs.writeFileSync(
            './moduCache.json',
            fs.readFileSync(name),
            'utf8'
        )
    } catch (err) {
        error("Cannot write to './moduCache.json'")
        error(`Full error:\n${err}`)
    }
}