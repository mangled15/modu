import fs from 'node:fs/promises'

import { ok, warning, error } from '../logging/logging.js'
import { verbose } from '../logging/verbose.js'

import { fileExists } from '../checks/fileExists.js'
import { readDifficulty } from './readDifficulty.js'

let verboseEnabled = await verbose()

/**
 * @param {string} name - Name of the difficulty file (Ex. ExpertPlusStandard.dat)
 * @returns {void} void
*/
export async function setDifficulty(name) {
    name = `./${name}`
    if (typeof name === null || typeof name === undefined || !name) {
        error(`>> setDifficulty(${name}) << | Name cannot be null/undefined`)
        return null
    } else if (verboseEnabled) {
        ok(`setDifficulty(${name}) > if (typeof name === null) | Name is not null`)
    }

    if (typeof name != 'string') {
        error(`>> setDifficulty(${name}) << | Name is not a String`)
        return null;
    } else if (verboseEnabled) {
        ok(`setDifficulty(${name}) > if (typeof name != 'string') | Name is a string`)
    }

    if (!await fileExists(`./${name}`)) {
        error(`>> setDifficulty(${name}) << | ${name} cannot be found`)
        return null;
    } else if (verboseEnabled) {
        ok(`setDifficulty(${name}) > if (!fileExists('./${name}')) | File exists`)
    }

    ok(`${name} has been found`)

    try {
        await fs.writeFile(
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
}