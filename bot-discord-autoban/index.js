const http = require('http');
http.createServer((req, res) => res.end('Bot actif')).listen(process.env.PORT || 3000);

const { Client, GatewayIntentBits, Partials } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
  ],
  partials: [Partials.Message, Partials.Channel],
});

// ─── Configuration ────────────────────────────────────────────────────────────
const TOKEN = process.env.DISCORD_TOKEN;

// Sépare les IDs par des virgules dans la variable d'environnement
// Exemple : "123456789,987654321"
const SALONS_INTERDITS = (process.env.SALONS_INTERDITS || '')
  .split(',')
  .map(id => id.trim())
  .filter(Boolean);
// ──────────────────────────────────────────────────────────────────────────────

if (!TOKEN) {
  console.error('❌ DISCORD_TOKEN manquant dans les variables d\'environnement.');
  process.exit(1);
}

if (SALONS_INTERDITS.length === 0) {
  console.warn('⚠️  Aucun salon interdit configuré (SALONS_INTERDITS vide).');
}

client.once('ready', () => {
  console.log(`✅ Bot connecté : ${client.user.tag}`);
  console.log(`🔒 Salons surveillés : ${SALONS_INTERDITS.join(', ') || 'aucun'}`);
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;
  if (!SALONS_INTERDITS.includes(message.channel.id)) return;

  try {
    await message.delete();
    const member = message.guild.members.cache.get(message.author.id)
      || await message.guild.members.fetch(message.author.id);
    await member.ban({ reason: 'Message dans salon interdit' });
    console.log(`🔨 Banni : ${message.author.tag} (${message.author.id}) dans #${message.channel.name}`);
  } catch (error) {
    console.error('❌ Erreur :', error.message);
  }
});

client.login(TOKEN);
