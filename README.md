# 🔨 Bot Discord Auto-Ban

Ban automatiquement tout utilisateur qui envoie un message dans un salon interdit.

---

## ⚙️ Installation

### 1. Cloner le repo
```bash
git clone https://github.com/TON_PSEUDO/bot-discord-autoban.git
cd bot-discord-autoban
npm install
```

### 2. Configurer les variables d'environnement
Copie le fichier exemple et remplis-le :
```bash
cp .env.example .env
```

Ouvre `.env` et renseigne :
```
DISCORD_TOKEN=ton_token_ici
SALONS_INTERDITS=ID_SALON_1,ID_SALON_2
```

### 3. Lancer le bot
```bash
npm start
```

---

## 🌐 Déployer sur Render (gratuit)

1. Crée un compte sur [render.com](https://render.com)
2. **New → Web Service** → connecte ton repo GitHub
3. Dans les paramètres :
   - **Build Command** : `npm install`
   - **Start Command** : `npm start`
4. Ajoute les variables d'environnement dans **Environment** :
   - `DISCORD_TOKEN` → ton token
   - `SALONS_INTERDITS` → les IDs séparés par des virgules
5. Clique **Deploy**

---

## 🔑 Obtenir le token et les IDs

### Token du bot
1. Va sur [discord.com/developers/applications](https://discord.com/developers/applications)
2. Crée une application → onglet **Bot**
3. Clique **Reset Token** et copie-le
4. Active les intents : **Server Members Intent** et **Message Content Intent**

### IDs des salons
1. Active le **Mode Développeur** dans Discord (Paramètres → Avancé)
2. Clic droit sur un salon → **Copier l'identifiant**

### Permissions requises
Lors de l'invitation du bot, il lui faut :
- `Ban Members`
- `Manage Messages`
- `Read Message History`

---

## ⚠️ Important

- Le rôle du bot doit être **au-dessus** des membres à bannir dans la hiérarchie des rôles
- Ne jamais mettre le token directement dans le code
- Le fichier `.env` est dans `.gitignore` pour ne pas être envoyé sur GitHub
