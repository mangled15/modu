import fs from 'node:fs'

import { ok, warning, error } from '../logging/logging.js'
import { verbose } from '../logging/verbose.js'
import { fileExists } from '../checks/fileExists.js'

const verboseEnabled = verbose()

/**
 * @returns {JSON} json of the difficulty .dat file
 */
export function readDifficulty() {
    let datName
    if (fileExists('./moduConfig.json')) {
        let config = fs.readFileSync('./moduConfig.json')
        let config_json = JSON.parse(config)
        datName = config_json.difficulty
    } else {
        error("Cannot find moduConfig.json")
        return;
    }

    let data
    let json

    datName = './moduCache.json' // cursed?
    try {
        data = fs.readFileSync(datName, 'utf8')
        if (verboseEnabled) {
            ok(`${datName} has been read`)
        }
    } catch (err) {
        error(`>> fs.readFile(${datName}) << | Cannot read file`)
        error(`full error:\n${err}`)
        return;
    }

    try {
        json = JSON.parse(data)
        if (verboseEnabled) {
            ok(`${datName} has been parsed`)
        }
    } catch (err) {
        error(`>> JSON.parse(data) << | Cannot parse data`)
        error(`full error:\n${err}`)
        return;
    }

    json.customData ??= {}
    json.customData.environment ??= []
    json.customData.customEvents ??= []
    json.customData.materials ??= []

    return json;
}