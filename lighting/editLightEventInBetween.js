import { readDifficulty } from '../difficulty/readDifficulty.js'
import { ok, warning, error } from '../logging/logging.js'
import { verbose } from '../logging/verbose.js'
import { writeToCache } from '../writing/writing.js'

/**
 * @typedef {Object} lightEventProperties
 * @property {number} [lightID] - What ID does the light event get?
 * @property {number} [brightness] - How bright should the light be? 1 is default brightness but can go way above or below.
 * @property {any} [color] - What color should the light be? Look at the wiki on how you should input colors. https://heck.aeroluna.dev/items/events/
 * @property {string} [easing] - What easing style should the light event have?
 * @property {string} [lerpType] - What lerping should the light even have? Either "RGB" or "HSV"
 * @property {number} [type] - Type of lighting event. 0 = off, 1 = on, 2 = flash, 3 = fade, 4 = transition. I think idk 67420
 * @property {number} [eventLane] - What should the event type be? (What lane like in Chromapper basically?)
 */

/**
 * Gets every light event between startBeat and endBeat and changes it properties. Docs: https://heck.aeroluna.dev/items/events/
 * @param {number} startBeat - the start beat (inclusive)
 * @param {number} endBeat - the end beat (inclusive)
 * @param {lightEventProperties} properties - properties of the light event
 */
export function editLightEventInBetween(startBeat, endBeat, properties) {
    if (!startBeat || !endBeat|| !properties) {
        error("Expected 3 arguments in editLightEventInBetween(startBeat, endBeat, properties)")
        return;
    }
    // ChatGPT told me to use object.keys instead of properties == {} when i asked about why the editlightevent is not working so yh
    if (Object.keys(properties).length == 0) { 
        warning("No properties have been passed into editLightEventInBetween(startBeat, endBeat, properties)")
    }

    const json = readDifficulty()
    let basicBeatmapEvents
    try {
        basicBeatmapEvents = json.basicBeatmapEvents
    } catch (err) {
        error(">> json.basicBeatmapEvents << | Cannot get basicBeatmapEvents")
    }

    const newLightEvent = {
        i: properties.type ?? 0,
        et: properties.eventLane ?? 0,
        f: properties.brightness ?? 1,
        customData: {
            color: properties.color,
            easing: properties.easing,
            lightID: properties.lightID,
            lerpType: properties.lerpType
        }
    }

    basicBeatmapEvents.forEach(lightEvent => {
        if (lightEvent.b >= startBeat && lightEvent.b <= endBeat) {
            Object.assign(lightEvent, newLightEvent); // ChatGPT explained to me what Object.assign is and why I should use it here
        }
    });

    writeToCache(json)
}