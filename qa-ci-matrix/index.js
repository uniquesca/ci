import core from "@actions/core";
import {CiEnvironment} from "../src/classes/CiEnvironment.js";

try {
    const env = CiEnvironment.fromEnvironmentFile();
    for (let key in env.job_matrix) {
        // Add php xdebug extension as it's necessary for coverage
        const php = env.job_matrix[key].php;
        if (php.extensions.indexOf("xdebug") === -1) {
            php.extensions = php.extensions.trim() ? php.extensions + ', xdebug' : 'xdebug';
        }
    }
    core.setOutput("matrix", JSON.stringify(env.job_matrix));
    core.debug("Generated matrix:");
    core.debug(JSON.stringify(env.job_matrix));
} catch (error) {
    core.setFailed(error.message);
}
