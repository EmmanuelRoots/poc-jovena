# 🚀 Quick Start - Google OAuth 2.0

## ⚡ Configuration en 5 minutes

### Étape 1 : Créer un Client ID Google (2 min)

1. Allez sur [Google Cloud Console](https://console.cloud.google.com/)
2. Créez un projet (ou sélectionnez-en un)
3. **API et services** → **Identifiants** → **+ Créer des identifiants** → **ID client OAuth**
4. Type : **Application Web**
5. **Origines JavaScript autorisées** :
   ```
   http://127.0.0.1:3000
   http://127.0.0.1:5173
   ```
6. **URI de redirection autorisés** :
   ```
   http://127.0.0.1:3000
   http://127.0.0.1:5173
   ```
7. Cliquez sur **Créer**
8. **Copiez le Client ID** (format : `123456789-abc...xyz.apps.googleusercontent.com`)

---

### Étape 2 : Configurer l'application (1 min)

Ouvrez `.env` et ajoutez :

```env
VITE_GOOGLE_CLIENT_ID=VOTRE_CLIENT_ID_ICI
```

**Exemple** :
```env
VITE_GOOGLE_CLIENT_ID=123456789-abcdefghijklmnop.apps.googleusercontent.com
```

---

### Étape 3 : Lancer l'application (1 min)

```bash
npm run dev
```

---

### Étape 4 : Tester (1 min)

1. Ouvrez votre navigateur sur : **`http://127.0.0.1:3000`** ⚠️ (PAS `localhost`)
2. Cliquez sur **⚙️ Paramètres**
3. Cliquez sur **"Se connecter avec Google"**
4. Sélectionnez votre compte Google
5. ✅ **Vous êtes connecté !**

---

## ⚠️ IMPORTANT : Utilisez 127.0.0.1 au lieu de localhost

### ❌ Ne fonctionne PAS :
```
http://localhost:3000
```

### ✅ Fonctionne :
```
http://127.0.0.1:3000
```

**Pourquoi ?**  
Google Cloud Console n'accepte pas toujours `localhost` comme origine autorisée. Utilisez `127.0.0.1` à la place (c'est la même chose, mais en adresse IP).

---

## 🎯 Deux méthodes de connexion disponibles

### 1. 🔵 Google OAuth (Recommandé)

- ✅ Photo de profil
- ✅ Email réel
- ✅ Sécurisé
- ✅ Moderne

**Comment ?**  
Cliquez sur "Se connecter avec Google" dans le modal de connexion.

---

### 2. 🔐 Authentification Admin (Démo)

- ✅ Pas de configuration
- ✅ Prêt à l'emploi
- ⚠️ Pour tests uniquement

**Identifiants** :
- **Login** : `AdminDemo`
- **Password** : `4dm1nD3m0`

**Comment ?**  
Entrez les identifiants dans le formulaire de connexion.

---

## 🐛 Problèmes courants

### "Google OAuth Client ID not configured"

**Solution** : Vérifiez que `.env` contient `VITE_GOOGLE_CLIENT_ID=...` et redémarrez le serveur.

---

### "redirect_uri_mismatch"

**Solution** :
1. Vérifiez que vous accédez à l'app via `http://127.0.0.1:3000` (pas `localhost`)
2. Vérifiez que `http://127.0.0.1:3000` est dans les origines autorisées de Google Cloud Console

---

### "Popup bloquée"

**Solution** : Autorisez les popups pour `127.0.0.1` dans votre navigateur.

---

## 📚 Documentation complète

- **Configuration détaillée** : `OAUTH_GOOGLE_SETUP.md`
- **Fix localhost** : `GOOGLE_OAUTH_LOCALHOST_FIX.md`
- **Changelog** : `CHANGELOG_OAUTH.md`

---

## ✅ Checklist

Avant de tester, vérifiez :

- [ ] Client ID créé dans Google Cloud Console
- [ ] Origines configurées avec `127.0.0.1:3000`
- [ ] `VITE_GOOGLE_CLIENT_ID` dans `.env`
- [ ] Serveur redémarré
- [ ] Navigateur sur `http://127.0.0.1:3000` (pas `localhost`)

---

## 🎉 C'est tout !

Votre application dispose maintenant de l'authentification Google OAuth 2.0 !

**Profitez-en !** 🚀

