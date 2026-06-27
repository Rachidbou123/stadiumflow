const dns = require('dns');
dns.setDefaultResultOrder('ipv4first');

const { Client } = require('discord.js-selfbot-v13');
const { Streamer, playStream } = require('@gabrielmaialva33/discord-video-stream');

const client = new Client();
const streamer = new Streamer(client);

client.on('debug', console.log);

// =============================================================================
const TOKEN = 'MTUxOTExMTgyNjE5NTg3ODAwMA.Gedxbt.A_eONMQ0aE7zXSkt5tENDh09oaGOEtvxv0Dtd8'; 
const STREAM_URL = 'https://lidapotenmsbh.s3.us-east-1.amazonaws.com/btsport_720p30.m3u8'; 
const GUILD_ID = '1516617820128018442';        
const CHANNEL_ID = '1516626474461827184';  
// =============================================================================

client.on('ready', async () => {
    console.log(`\n[+] Connected successfully as: ${client.user.tag}`);
    try {
        console.log('[+] Attempting to join voice channel...');
        await streamer.joinVoice(GUILD_ID, CHANNEL_ID);
        console.log('[+] Connected! Starting stream broadcast...');
        
        await playStream(STREAM_URL, streamer, {
            type: 'go-live',     
            width: 1280,         
            height: 720,
            frameRate: 30,       
            bitrateVideo: 3000,  
            bitrateVideoMax: 5000,
            noTranscoding: false 
        });
    } catch (error) {
        console.error('\n[-] Error during streaming:', error);
    }
});

client.login(TOKEN);

