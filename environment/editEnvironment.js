import { readDifficulty } from '../difficulty/readDifficulty.js'
import { ok, warning, error } from '../logging/logging.js'
import { verbose } from '../logging/verbose.js'
import { writeToCache } from '../writing/writing.js'

/**
 * @typedef {"Regex"|"Exact"|"Contains"|"StartsWith"|"EndsWith"} LookupMethod
 */

/**
 * @typedef {Object} modifyEnvironmentProperties
 * @property {string} id - Enter the id of the EnvironmentObject
 * @property {LookupMethod} lookupMethod - What method should be used to look up the object? Regex, Exact, Contains, StartsWith, EndsWith. Default = Regex
 * @property {number} [duplicate] - How many duplicates should be made of the object?
 * @property {boolean} [active] - Should the object activated? | true or false. Default = true
 * @property {any} [position] - Where should the object be positioned?
 * @property {any} [rotation] - How should the object be rotated?
 * @property {any} [scale] - How big should the object be?
 * @property {any} [localPosition] - Where should the object be positioned relitive to it's set position?
 * @property {any} [localRotation] - How should the object be rotated relative to it's set rotation??
 * @property {any} [track] - What track should be assigned to the object?
 * @property {{
 *      ILightWithId?: {
 *          lightID?: number
 *          type?: number
 *      }
 *      BloomFogEnvironment?: {
 *          attenuation?: number
 *          startY?: number
 *          height?: number
 *      }
 *      TubeBloomPrePassLight?: {
 *          colorAlphaMultiplier?: number
 *          bloomFogIntensityMultiplier?: number
 *      }
 * }} [components]
 */

/**
 * Used to modify(NOT ANIMATE) objects in the environment. It can be pretty complicated. For more information go to https://heck.aeroluna.dev/environment/environment/
 * @param {modifyEnvironmentProperties} properties
 */
export function editEnvironment(properties) {
    const json = readDifficulty()
    if (json && properties) {
        json.customData.environment.push(properties)
    }

    writeToCache(json)
}