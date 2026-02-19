const FtpDeploy = require("ftp-deploy");
const ftpDeploy = new FtpDeploy();

// Very simple config - just test uploading index.html
const config = {
  user: "home@jalaram.co.ke",
  password: "Jalaram@2025",
  host: "ftp.jalaram.co.ke",
  port: 21,
  localRoot: __dirname + "/dist",
  remoteRoot: "/public_html/",
  include: ["index.html"],  // Only upload index.html first
  deleteRemote: false,
  forcePasv: true
};

console.log("🧪 Testing upload of just index.html...");

ftpDeploy.deploy(config)
  .then(() => {
    console.log("✅ SUCCESS! index.html uploaded");
    console.log("🌐 Check: http://jalaram.co.ke");
  })
  .catch((err) => {
    console.log("❌ FAILED:", err.message);
  });
