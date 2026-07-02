require("dotenv").config();

const os = require("os");
const fs = require("fs/promises");
const path = require("path");

const platform = os.platform();
const arch = os.arch();

const totalMemory =
    (os.totalmem() / 1024 / 1024 / 1024).toFixed(2);

const appName = process.env.APP_NAME;
const reportFile = process.env.REPORT_FILE || "report.txt";

 
const report = `
===== ${appName} =====
Platform: ${platform}
Architecture: ${arch}
Total Memory: ${totalMemory} GB
`;

async function generateReport() {

 try {

   await fs.writeFile(reportFile, report);
   console.log(
    `Report saved to: ${path.basename(reportFile)} (extension: ${path.extname(reportFile)})`
);

 }
 catch (error) {
   console.error("Error generating report:", error);
 }

}

generateReport();