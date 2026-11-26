// logger.js

function info(message) {
    console.log(`[INFO] ${new Date().toLocaleString()} - ${message}`);
}

function success(message) {
    console.log(`[SUCCESS] ${message}`);
}

function warning(message) {
    console.warn(`[WARNING] ${message}`);
}

function error(message) {
    console.error(`[ERROR] ${message}`);
}

module.exports = {
    info,
    success,
    warning,
    error
};