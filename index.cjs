const dns = require('dns');
dns.setDefaultResultOrder('ipv4first');

const { Client } = require('discord.js-selfbot-v13');
const { Streamer, playStream } = require('@gabrielmaialva33/discord-video-stream');

const client = new Client();
const streamer = new Streamer(client);

client.on('debug', console.log);

// =============================================================================
const TOKEN = 'MTUxOTExMTgyNjE5NTg3ODAwMA.Gedxbt.A_eONMQ0aE7zXSkt5tENDh09oaGOEtvxv0Dtd8'; 
const STREAM_URL = 'https://vip.1x2.space/playlist/KiQQTdXE_3SR0ox4ohvFDDriothnpHaEsY6EjHo9A48E-Igr--Bld2oQC6Oh4f-dmQ-CVcm7WoKXQw4GnOuQ7_rdTw/L0dPc1FGYkRuYS9wbC9INHNJQUFBQUFBQUFBdzNReTNLQ01CUUEwRi5DQzZoMHlaandxREJEbnBoZEVtS3BCRVhIQWVuWDE5MVpINWYwY0xqQVRoc3c1cEFhY0lrSmt5aTRYSHJZV3dpLmJJZHp4OHRGeTRGd0VDVkRKT2JYZW5YVDRkbEhKSFFkaXRYSTN3eTlTNHZtaDBhRTBieTZFM2pwdXNEQzNjcWxZVjRaVHFnVTVjWVpXbXFhYXBFUFNRM3oyUEwwMGVDcVVia1hEQ3Fob3Q3VGthdzl6azd5NkRlTDdXcFJHTEpnMkxrcDNTak1CUVBTdU80Y1NGSGRWUkNEUU9KUEZQalpkLlNYUWlvc3pvcVd2eVR0NXFXZFlqakRFQm9rVGthSzc0LlJ2b3BTMDNSZ1U0anFfQ2M1ajVpMTBSaW9icjdaU1RXOEtKUG1tZ25GY05KeXNpcnZzWTRxcjN5N05ia0ZlZnhjeUhmV3NpRDlCelZWYnhoQkFRQUEvZGE4NDI1OTYxMzliY2E0MDUxZDUzYzY4MzhhMTJhNzYvaW5kZXgubTN1OA-index.m3u8'; 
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

