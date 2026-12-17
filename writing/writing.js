import fs from 'node:fs/promises'

import { fileExists } from '../checks/fileExists.js'
import { ok, warning, error } from '../logging/logging.js'
import { verbose } from '../logging/verbose.js'

export async function writeToDiff(data) {
    let datName
    if (fileExists('./moduConfig.json')) {
        let config = await fs.readFile('./moduConfig.json')
        let config_json = await JSON.parse(config)
        datName = config_json.difficulty
    } else {
        error("Cannot find moduConfig.json")
        return;
    }

    try {
        await fs.writeFile(datName, JSON.stringify(data, null, 2))
    } catch (err) {
        error(">> await fs.writeFile(datName, JSON.stringify(data, null, 2)) << | Cannot write to file")
        error(`Full error:\n${err}`)
    }
}