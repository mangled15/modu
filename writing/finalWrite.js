import fs from 'node:fs'

import { fileExists } from '../checks/fileExists.js'
import { ok, warning, error } from '../logging/logging.js'
import { verbose } from '../logging/verbose.js'
import {infoExists} from '../info/infoExists.js'

/**
 * (REQUIRED TO BE AT THE END) Writes your modchart to the difficulty file
 * @returns {void}
 */
export function writeToDiff() {
    if (!fileExists('./moduCache.json')) {
        error("Cannot find moduCache.json")
        return;
    }

    if (!infoExists()) {
        error("Cannot find Info.dat (finalWrite.js)")
        return;
    }

    // reading info.dat and getting song name
    let songName
    let infoJSON
    try {
        const info = fs.readFileSync('./info.dat')
        infoJSON = JSON.parse(info)
        songName = infoJSON._songName
    } catch (err) {
        error("Cannot read/parse Info.dat")
        error(`Full error:\n ${err}`)
        return;
    }

    // writing to the diff
    const baseDir = `../OutputMaps/${songName}`

    const diffName = JSON.parse(fs.readFileSync('./moduConfig.json')).difficulty
    try {
        fs.mkdirSync(baseDir, {recursive: true})
        fs.writeFileSync(`${baseDir}/${diffName}`, fs.readFileSync('./moduCache.json'))
        ok(`Succesfully wrote to ${baseDir}/${diffName}`)
    } catch (err) {
        error(`Cannot write to ${baseDir} (diff)`)
        error(`Full error:\n${err}`)
        return;
    }

    // copying cover, song and bpm info
    try {
        const coverName = infoJSON._coverImageFilename
        const songName = infoJSON._songFilename

        fs.copyFileSync(coverName, `${baseDir}/${coverName}`),
        fs.copyFileSync(songName, `${baseDir}/${songName}`)

        fs.copyFileSync('./BPMInfo.dat', `${baseDir}/BPMInfo.dat`)

    } catch (err) {
        error(`Cannot write to ${baseDir} (cover/song/bpmInfo)`)
        error(`Full error:\n${err}`)
    }
}