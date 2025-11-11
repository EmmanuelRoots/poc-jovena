# 🔧 Fix : Google OAuth ne fonctionne pas avec localhost

## ❌ Problème

Google Cloud Console **refuse** ou **n'accepte pas** l'URL `http://localhost:3000` dans les origines JavaScript autorisées.

---

## ✅ Solutions (3 méthodes)

### 🎯 Solution 1 : Utiliser 127.0.0.1 (RECOMMANDÉ - Le plus simple)

#### Étape 1 : Configuration Google Cloud Console

1. Allez sur [Google Cloud Console](https://console.cloud.google.com/)
2. **API et services** → **Identifiants**
3. Cliquez sur votre **Client ID OAuth 2.0**
4. Dans **"Origines JavaScript autorisées"**, ajoutez :
   ```
   http://127.0.0.1:3000
   http://127.0.0.1:5173
   ```
5. Dans **"URI de redirection autorisés"**, ajoutez :
   ```
   http://127.0.0.1:3000
   http://127.0.0.1:5173
   ```
6. Cliquez sur **"Enregistrer"**

#### Étape 2 : Accéder à l'application

Au lieu d'utiliser `http://localhost:3000`, utilisez :

```
http://127.0.0.1:3000
```

**C'est tout !** 🎉

#### Pourquoi ça marche ?

- `127.0.0.1` est l'adresse IP de localhost
- Google accepte les adresses IP
- Votre navigateur comprend que `127.0.0.1` = `localhost`

---

### 🎯 Solution 2 : Utiliser un domaine local personnalisé

#### Étape 1 : Modifier le fichier hosts

**Windows** :
1. Ouvrez le Bloc-notes **en tant qu'administrateur**
2. Ouvrez le fichier : `C:\Windows\System32\drivers\etc\hosts`
3. Ajoutez cette ligne à la fin :
   ```
   127.0.0.1 monapp.local
   ```
4. Sauvegardez

**Mac/Linux** :
1. Ouvrez le terminal
2. Exécutez :
   ```bash
   sudo nano /etc/hosts
   ```
3. Ajoutez cette ligne à la fin :
   ```
   127.0.0.1 monapp.local
   ```
4. Sauvegardez (Ctrl+O, Enter, Ctrl+X)

#### Étape 2 : Configuration Google Cloud Console

1. Dans **"Origines JavaScript autorisées"**, ajoutez :
   ```
   http://monapp.local:3000
   ```
2. Dans **"URI de redirection autorisés"**, ajoutez :
   ```
   http://monapp.local:3000
   ```
3. Cliquez sur **"Enregistrer"**

#### Étape 3 : Accéder à l'application

Utilisez :
```
http://monapp.local:3000
```

---

### 🎯 Solution 3 : Utiliser ngrok (pour tester en ligne)

#### Étape 1 : Installer ngrok

**Option A : npm**
```bash
npm install -g ngrok
```

**Option B : Téléchargement**
1. Allez sur [ngrok.com](https://ngrok.com/)
2. Téléchargez et installez

#### Étape 2 : Lancer l'application

```bash
npm run dev
```

#### Étape 3 : Créer un tunnel ngrok

Dans un **nouveau terminal** :
```bash
ngrok http 3000
```

Vous verrez quelque chose comme :
```
Forwarding  https://abc123def456.ngrok.io -> http://localhost:3000
```

#### Étape 4 : Configuration Google Cloud Console

1. Copiez l'URL HTTPS fournie par ngrok (ex: `https://abc123def456.ngrok.io`)
2. Dans **"Origines JavaScript autorisées"**, ajoutez :
   ```
   https://abc123def456.ngrok.io
   ```
3. Dans **"URI de redirection autorisés"**, ajoutez :
   ```
   https://abc123def456.ngrok.io
   ```
4. Cliquez sur **"Enregistrer"**

#### Étape 5 : Accéder à l'application

Utilisez l'URL ngrok :
```
https://abc123def456.ngrok.io
```

**⚠️ Note** : L'URL ngrok change à chaque redémarrage (version gratuite)

---

## 📊 Comparaison des solutions

| Solution | Difficulté | Avantages | Inconvénients |
|----------|-----------|-----------|---------------|
| **127.0.0.1** | ⭐ Facile | Immédiat, pas de config | URL moins lisible |
| **Domaine local** | ⭐⭐ Moyen | URL personnalisée | Modification système |
| **ngrok** | ⭐⭐⭐ Avancé | HTTPS, partage possible | URL change, nécessite compte |

---

## 🎯 Recommandation

### Pour le développement local :
✅ **Utilisez la Solution 1 (127.0.0.1)**

C'est la plus simple et la plus rapide !

### Pour partager avec d'autres :
✅ **Utilisez la Solution 3 (ngrok)**

Permet de tester depuis n'importe où.

---

## 🔍 Vérification

### Comment savoir si ça fonctionne ?

1. Accédez à votre application via l'URL configurée
2. Cliquez sur **⚙️ Paramètres**
3. Cliquez sur **"Se connecter avec Google"**
4. Si la popup Google s'ouvre → ✅ **Ça marche !**
5. Si erreur "redirect_uri_mismatch" → ❌ Vérifiez la configuration

---

## 🐛 Erreurs courantes

### Erreur : "redirect_uri_mismatch"

**Message complet** :
```
Error 400: redirect_uri_mismatch
The redirect URI in the request, http://localhost:3000, does not match
the ones authorized for the OAuth client.
```

**Cause** : L'URL utilisée ne correspond pas à celle configurée dans Google Cloud Console

**Solution** :
1. Vérifiez l'URL dans votre navigateur
2. Vérifiez l'URL dans Google Cloud Console
3. Elles doivent être **EXACTEMENT** identiques (même port, même protocole)

**Exemples** :
- ❌ Navigateur : `localhost:3000` / Console : `127.0.0.1:3000` → **Erreur**
- ✅ Navigateur : `127.0.0.1:3000` / Console : `127.0.0.1:3000` → **OK**

---

### Erreur : "origin_mismatch"

**Cause** : L'origine JavaScript n'est pas autorisée

**Solution** :
1. Allez dans Google Cloud Console
2. Vérifiez **"Origines JavaScript autorisées"**
3. Ajoutez l'URL exacte que vous utilisez

---

### Erreur : "idpiframe_initialization_failed"

**Cause** : Cookies tiers bloqués

**Solution** :
1. Autorisez les cookies tiers pour votre domaine
2. Ou utilisez un navigateur en mode navigation privée
3. Ou désactivez temporairement les bloqueurs de cookies

---

## 📝 Configuration complète recommandée

### Dans Google Cloud Console

**Origines JavaScript autorisées** :
```
http://127.0.0.1:3000
http://127.0.0.1:5173
http://localhost:3000
http://localhost:5173
```

**URI de redirection autorisés** :
```
http://127.0.0.1:3000
http://127.0.0.1:5173
http://localhost:3000
http://localhost:5173
```

**Pourquoi les deux ?**
- Certains navigateurs utilisent `localhost`
- D'autres utilisent `127.0.0.1`
- Avoir les deux garantit la compatibilité

---

## 🚀 Test rapide

### Étapes pour tester

1. **Configurez Google Cloud Console** avec `127.0.0.1:3000`
2. **Ajoutez le Client ID** dans `.env` :
   ```env
   VITE_GOOGLE_CLIENT_ID=votre-client-id.apps.googleusercontent.com
   ```
3. **Redémarrez le serveur** :
   ```bash
   npm run dev
   ```
4. **Ouvrez le navigateur** sur `http://127.0.0.1:3000`
5. **Cliquez sur ⚙️** → **"Se connecter avec Google"**
6. **Sélectionnez votre compte Google**
7. ✅ **Vous êtes connecté !**

---

## 💡 Astuce Pro

### Créer un alias dans package.json

Ajoutez dans `package.json` :

```json
{
  "scripts": {
    "dev": "vite",
    "dev:ip": "vite --host 127.0.0.1"
  }
}
```

Puis lancez :
```bash
npm run dev:ip
```

L'application s'ouvrira automatiquement sur `http://127.0.0.1:3000` !

---

## 📚 Ressources

- [Google OAuth 2.0 Documentation](https://developers.google.com/identity/protocols/oauth2)
- [ngrok Documentation](https://ngrok.com/docs)
- [Vite Configuration](https://vitejs.dev/config/)

---

## ✅ Checklist finale

Avant de tester, vérifiez :

- [ ] Client ID OAuth créé dans Google Cloud Console
- [ ] Origines JavaScript autorisées configurées avec `127.0.0.1:3000`
- [ ] URI de redirection autorisés configurés avec `127.0.0.1:3000`
- [ ] `VITE_GOOGLE_CLIENT_ID` ajouté dans `.env`
- [ ] Serveur redémarré (`npm run dev`)
- [ ] Navigateur ouvert sur `http://127.0.0.1:3000` (pas `localhost`)
- [ ] Cookies tiers autorisés

Si tout est coché → **Ça devrait fonctionner !** 🎉

---

**Besoin d'aide ?** Consultez `OAUTH_GOOGLE_SETUP.md` pour le guide complet.

