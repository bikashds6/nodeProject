const express = require('express');
const dayjs = require('dayjs');
const app = express();
const port = 8080;

app.get('/tasks', async (req, res) => {
    const data = await readLogData();
    res.send(data);
    // res.json(data);
});

app.get("/", (req, res) => {
    const today = dayjs().format('YYYY-MM-DD')
    res.send(`Welcome to the Task Tracker! - ${today}`);
});

const readData = require("./taskManager");
async function readLogData() {
    try {
        const logData = await readData.readData();
        console.log("Log data read successfully:", logData);
        return logData;
    } catch (err) {
        console.error("Error reading log data:", err);
        throw err;
    }
}

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});