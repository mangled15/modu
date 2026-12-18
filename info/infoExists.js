import { ok, warning, error } from '../logging/logging.js'
import { fileExists } from '../checks/fileExists.js'
export function infoExists() {
    if (!fileExists("./Info.dat")) {
        return false;
    }
    return true;
}