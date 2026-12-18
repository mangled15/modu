import { ok, warning, error } from '../logging/logging.js'
import { fileExists } from '../checks/fileExists.js'
import { verbose } from '../logging/verbose.js'
import fs from 'node:fs'
import { infoExists } from './infoExists.js'
/**
 * @typedef {Object} PlayerOptions
 * @property {boolean} [_reduceDebris]
 * @property {boolean} [_noTextsAndHuds]
 * @property {boolean} [_noFailEffects]
 * @property {boolean} [_advancedHud]
 * @property {boolean} [_autoRestart]
 * @property {number} [_saberTrailIntensity]
 * @property {boolean} [_hideNoteSpawnEffect]
 * @property {boolean} [_adaptiveSfx]
 * @property {"AllEffects"|"StrobeFilter"|"NoEffects"} [_environmentEffectsFilterDefaultPreset]
 * @property {"AllEffects"|"StrobeFilter"|"NoEffects"} [_environmentEffectsFilterExpertPlusPreset]
 */

/**
 * @typedef {Object} Environments
 * @property {boolean} [_overrideEnvironments] - Turn Environment override on or off.
 */

/**
 * @typedef {Object} GraphicsSettings
 * @property {number} [_mirrorGraphicsSettings] - Set the quality of the mirror. 0-3 0 being off and 3 being highest.
 * @property {boolean} [_mainEffectGraphicsSettings] - Turn on or off Bloom Post Process
 * @property {number} [_smokeGraphicsSettings] - Enable or disable the smoke effect. 0 being off and 1 being on.
 * @property {boolean} [_burnMarkTrailsEnabled] - Hidden setting: Hides burn trails left by sabers.
 * @property {boolean} [_screenDisplacementEffectsEnabled] - Enable or disable screen distortion effects.
 * @property {number} [_maxShockwaveParticles] - Sets the max shockwave particles. 0-2
 */

/**
 * @typedef {Object} Settings
 * @property {PlayerOptions} [_playerOptions]
 * @property {Environments} [environments]
 * @property {GraphicsSettings} [graphics]
 */

/**
 * @typedef {Object} requirements
 * @property {(
 *      "Noodle Extensions" |
 *      "Chroma" |
 *      "Mapping Extensions"
 * )[]} [requirements]
 * @property {*} [Chroma]
 */

/**
 * @typedef {Object} infoProperties
 * @property {"DefaultEnvironment"|"BigMirrorEnvironment"|"TriangleEnvironment"|"NiceEnvironment"|"KDAEnvironment"|"MonstercatEnvironment"|"DragonsEnvironment"|"OriginsEnvironment"|"CrabRaveEnvironment"|"PanicEnvironment"|"RocketEnvironment"|"GreenDayEnvironment"|"TimbalandEnvironment"|"FitBeatEnvironment"|"LinkinParkEnvironment"|"BTSEnvironment"|"BillieEnvironment"|"GagaEnvironment"} [environment] - What environment should the beat map use? This overwrite is disabled if the player has environment override turned on.
 * @property {string} [difficultyLabel] - What is the name of the diff? Example: from "Expert+" to "Brr brr patapiem"
 * @property {Array} [warnings] - HAS TO BE A ARRAY. Warn the user about certein things.
 * @property {Array} [information] - HAS TO BE A ARRAY. Say something the user should know :3
 * @property {Settings} [settings] - Allows you to suggest settings when starting the map.
 * @property {any} [requirements] - HAS TO BE A ARRAY. Set the requirements of the map. "Chroma", "Noodle Extensions", "Mapping Exensions".
 */

/**
 * Allows you to set information about the beat map. Documentation: https://heck.aeroluna.dev/settings/
 * @param {string} file - Info.dat is the default, you should not have to change it from the template.
 * @param {infoProperties} properties Information you can set for the map
 */
export function setInfo(properties) {
    if (!infoExists()) {
        error("Cannot find Info.dat (setInfo.js)")
        return;
    }

    let infoJSON
    let songName
    try {
        const data = fs.readFileSync('./Info.dat', 'utf8')
        infoJSON = JSON.parse(data)
        songName = infoJSON._songName
    } catch (err) {
        error("Cannot read/parse Info.dat")
        error(`Full error:\n${err}`)
    }

    if (infoJSON._difficultyBeatmapSets[0]._difficultyBeatmaps) {
        const diffArray = infoJSON._difficultyBeatmapSets[0]._difficultyBeatmaps
        for (let i = 0; i < diffArray.length; i++) {
            diffArray[i]._customData = {
                _settings: properties.settings,

                _warnings: properties.warnings,
                _information: properties.information,

                _difficultyLabel: properties.difficultyLabel,
                _requirements: properties.requirements
            }
        }
    } else {
        error("Cannot find difficulties in Info.dat (setInfo.js)")
    }
    const baseDir = `../OutputMaps/${songName}`
    try {
        fs.writeFileSync(`${baseDir}/Info.dat`, JSON.stringify(infoJSON, null, 4))
        ok(`Succesfully wrote to ${baseDir}/Info.dat`)
    } catch (err) {
        error(`Cannot write to ${baseDir}`)
        error(`Full error:\n${err}`)
    }
}