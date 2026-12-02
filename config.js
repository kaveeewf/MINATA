const fs = require('fs');
if (fs.existsSync('config.env')) require('dotenv').config({ path: './config.env' });

function convertToBool(text, fault = 'true') {
    return text === fault ? true : false;
}
module.exports = {
SESSION_ID: process.env.SESSION_ID || "",
ALIVE_IMG: process.env.ALIVE_IMG || "https://github.com/kaveeewf/MINATA/blob/main/images/Sung%20jin%20woo%E2%9D%A4_%F0%9F%94%A5.jpg?raw=true",
ALIVE_MSG: process.env.ALIVE_MSG || "*Hello👋 MINATA-MD Is Alive Now😍*",
BOT_OWNER: '94770593729',  // Replace with the owner's phone number



};
