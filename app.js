const readData = require("./taskManager");
async function readLogData() {
    try {
        const logData = await readData.readData();
        console.log("Log data read successfully:", logData);
    } catch (err) {
        console.error("Error reading log data:", err);
    }
}

readLogData();