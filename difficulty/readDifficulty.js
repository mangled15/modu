import fs from 'node:fs/promises'

import { ok, warning, error } from '../logging/logging.js'
import { verbose } from '../logging/verbose.js'
import { fileExists } from '../checks/fileExists.js'

const verboseEnabled = verbose()

/**
 * @returns {JSON} json of the difficulty .dat file
 */
export async function readDifficulty() {
    let datName
    if (fileExists('./moduConfig.json')) {
        let config = await fs.readFile('./moduConfig.json')
        let config_json = await JSON.parse(config)
        datName = config_json.difficulty
    } else {
        error("Cannot find moduConfig.json")
        return;
    }

    ok("Getting JSON data...")
    let data
    let json
    try {
        data = await fs.readFile(datName, 'utf8')
        if (verboseEnabled) {
            ok(`${datName} has been read`)
        }
    } catch (err) {
        error(`>> fs.readFile(${datName}) << | Cannot read file`)
        error(`full error:\n${err}`)
    }

    try {
        json = await JSON.parse(data)
        if (verboseEnabled) {
            ok(`${datName} has been parsed`)
        }
    } catch (err) {
        error(`>> JSON.parse(data) << | Cannot parse data`)
        error(`full error:\n${err}`)
        return;
    }

    return json;
}