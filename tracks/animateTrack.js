import { readDifficulty } from '../difficulty/readDifficulty.js'
import { ok, warning, error } from '../logging/logging.js'
import { verbose } from '../logging/verbose.js'
import { writeToCache } from '../writing/writing.js'
/**
 * Animates a track. Documentation: https://heck.aeroluna.dev/animation/tracks-and-points/
 * @typedef {Object} animateTrackProperties
 * @property {string} track - What track should be animated? (Can be an array)
 * @property {number} duration - How many beats should the track animation last?
 * @property {number} beat - On what beat should the animation start?
 * @property {number} [repeat] - How many times does this animation repeat?
 * @property {{
 *      position?: [][]
 *      localPosition?: [][]
 *      offsetPosition?: [][]
 *      definitePosition?: [][]
 *      rotation?: [][]
 *      localRotation?: [][]
 *      offsetWorldRotation?: [][]
 *      dissolve?: [][]
 *      dissolveArrow?: [][]
 *      scale?: [][]
 * }} animation
 */

/**
 * Animates a track
 * @param {animateTrackProperties} properties
 */
export function animateTrack(properties) {
    const json = readDifficulty()
    const newAnimateTrack = {
        b: properties.beat ?? 999,
        t: "AnimateTrack",
        d: {
            track: properties.track ?? "noTrackHasBeenSet",
            duration: properties.duration ?? 0,
            easing: properties.animation.easing,
            repeat: properties.repeat
        }
    }

    json.customData.customEvents.push(newAnimateTrack)

    writeToCache(json)
}