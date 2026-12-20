import { readDifficulty } from '../difficulty/readDifficulty.js'
import { ok, warning, error } from '../logging/logging.js'

/**
 * 
 * @param {number} startBeat
 * @param {number} endBeat
 * @returns {Array} an array with all of the light events between startBeat and endBeat
 */
export function getLightEventInBetween(startBeat, endBeat) {
    let lightEvents = []

    const json = readDifficulty()
    let basicBeatmapEvents
    try {
        basicBeatmapEvents = json.basicBeatmapEvents
    } catch (err) {
        error(">> json.basicBeatmapEvents << | Cannot get basicBeatmapEvents")
    }

    basicBeatmapEvents.forEach(lightEvent => {
        if (lightEvent.b >= startBeat && lightEvent.b <= endBeat) {
            lightEvents.push(lightEvent)
        }
    });

    if (Object.keys(lightEvents).length == 0) {
        warning(`>> getLightEventInBetween(${startBeat}, ${endBeat}) << found nothing`)
    }

    return lightEvents;
}