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

    console.log(datName, "datname")

    ok("Getting JSON data...")
    try {
        const data = await fs.readFile(datName, 'utf8')
        if (verboseEnabled) {
            ok(`${datname} has been read`)
        }
    } catch {
        error(`>> fs.readFileSync(${datName}) << | Cannot read file`)
    }

    try {
        const json = JSON.parse(data)
        if (verboseEnabled) {
            ok(`${datName} has been parsed`)
        }
    } catch {
        error(`>> JSON.parse(data) << | Cannot parse data`)
        return;
    }

    return json;
}