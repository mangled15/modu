import { readDifficulty } from '../difficulty/readDifficulty.js'
import { ok, warning, error } from '../logging/logging.js'
import { verbose } from '../logging/verbose.js'
import { writeToCache } from '../writing/writing.js'

/**
 * 
 * @param {number} beat
 * @returns {Array} an array with all of the light events between startBeat and endBeat
 */
export function getLightEvent(beat) {
    let lightEvents = []

    const json = readDifficulty()
    let basicBeatmapEvents
    try {
        basicBeatmapEvents = json.basicBeatmapEvents
    } catch (err) {
        error(">> json.basicBeatmapEvents << | Cannot get basicBeatmapEvents")
    }

    basicBeatmapEvents.forEach(lightEvent => {
        if (lightEvent.b == beat) {
            lightEvents.push(lightEvent)
        }
    });

    if (Object.keys(lightEvents).length == 0) {
        warning(`>> getLightEvent(${beat}) << found nothing`)
    }

    return lightEvents;
}