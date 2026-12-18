import { ok, warning, error } from '../logging/logging.js'
import { fileExists } from '../checks/fileExists.js'
export function cacheExists() {
    if (!fileExists("./moduCache.json")) {
        return false;
    }
    return true;
}