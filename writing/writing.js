import fs from 'node:fs'

import { fileExists } from '../checks/fileExists.js'
import { ok, warning, error } from '../logging/logging.js'
import { verbose } from '../logging/verbose.js'
import { infoExists } from '../info/infoExists.js'

export function writeToCache(data) {
    const verboseEnabled = verbose()
    let datName
    if (fileExists('./moduConfig.json')) {
        let config = fs.readFileSync('./moduConfig.json')
        let config_json = JSON.parse(config)
        datName = config_json.difficulty

        if (verboseEnabled) {
            ok("moduConfig has been found")
        }
    } else {
        error("Cannot find moduConfig.json")
        return;
    }

    if (!infoExists()) {
        error("Cannot find Info.dat (writing.js)")
        return;
    }

    try {
        fs.writeFileSync(`./moduCache.json`, JSON.stringify(data, null, 2))
        if (verboseEnabled) {
            ok(`Succesfully wrote to moduCache.json`)
        }
    } catch (err) {
        error(">> await fs.writeFileSync(datName, JSON.stringify(data, null, 2)) << | Cannot write to file")
        error(`Full error:\n${err}`)
    }
}