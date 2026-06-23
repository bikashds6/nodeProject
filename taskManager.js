const dirPath = __dirname;
const filePath = dirPath + "/data.json";
// console.log(__filename);
console.log("File path:", filePath);

const fs = require("fs");

function readData() {
    const readFilePromise = new Promise((resolve, reject) => {
        fs.readFile(filePath, "utf8", (err, data) => {
            if (err) {
                reject(err);
            } else {
                const jsonData = JSON.parse(data);
                resolve(jsonData);
            }
        });
    });
    return readFilePromise;
}

readData().then((data) => {
    console.log("Data read successfully:", data);
}).catch((err) => {
    console.error("Error reading data:", err);
});

module.exports = {
    readData
};