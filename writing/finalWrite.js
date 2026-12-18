import fs from 'node:fs'

import { fileExists } from '../checks/fileExists.js'
import { ok, warning, error } from '../logging/logging.js'
import { verbose } from '../logging/verbose.js'
import {infoExists} from '../info/infoExists.js'

export function writeToDiff() {
    if (!fileExists('./moduCache.json')) {
        error("Cannot find moduCache.json")
        return;
    }

    if (!infoExists()) {
        error("Cannot find Info.dat (finalWrite.js)")
        return;
    }

    let songName
    try {
        const info = fs.readFileSync('./info.dat')
        const info_json = JSON.parse(info)
        songName = info_json._songName
    } catch (err) {
        error("Cannot read/parse Info.dat")
        error(`Full error:\n ${err}`)
        return;
    }

    const diffName = JSON.parse(fs.readFileSync('./moduConfig.json')).difficulty
    try {
        fs.mkdirSync(`../OutputMaps/${songName}`, {recursive: true})
        fs.writeFileSync(`../OutputMaps/${songName}/${diffName}`, fs.readFileSync('./moduCache.json'))
        ok(`Succesfully wrote to ../OutputMaps/${songName}/${diffName}`)
    } catch (err) {
        error("Cannot write to OutputMaps")
        error(`Full error:\n${err}`)
        return;
    }
}