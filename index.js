const { Client, GatewayIntentBits } = require('discord.js');
require('dotenv').config();

const client = new Client({
	intents: [
		GatewayIntentBits.Guilds,
		GatewayIntentBits.GuildMessages,
		GatewayIntentBits.MessageContent
	]
});

client.once('ready', () => {
	console.log("World at War Bot ready!");
});

client.on('messageCreate', message => {
	// Ignore messages sent from other bots.
	if(message.author.bot){
		return;
	}

	if(message.content.toLowerCase() === 'hello') {
		message.reply('Hi there! This is the World at War Bot.');
	}
});

client.login(process.env.DISCORD_TOKEN);
