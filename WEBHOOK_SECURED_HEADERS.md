# 🔐 Webhooks Sécurisés avec Headers Personnalisés

## ✅ Fonctionnalité Implémentée

L'application supporte maintenant les **webhooks sécurisés** avec des headers d'authentification personnalisés (comme `X-API-Config` pour n8n).

---

## 🎯 Cas d'Usage

### **Webhooks Non Sécurisés**
```http
POST https://webhook.example.com/endpoint
Content-Type: application/json

{
  "message": "...",
  "dataContext": "...",
  "history": [...]
}
```

### **Webhooks Sécurisés avec Header Personnalisé**
```http
POST https://n8n.arkeup.com/webhook/d8096209-45f3-4825-9591-b83bfdc77b95
Content-Type: application/json
X-API-Config: d2e539b6-25b6-4606-a6c2-10a47691179d

{
  "message": "...",
  "dataContext": "...",
  "history": [...]
}
```

---

## 🔧 Configuration

### **Option 1 : Fichier `.env` (Recommandé)**

**Avantages** :
- ✅ Sécurisé (pas exposé dans l'interface)
- ✅ Automatiquement actif
- ✅ Prioritaire sur les paramètres

**Configuration** :

```env
# Webhook URL
VITE_WEBHOOK_URL=https://n8n.arkeup.com/webhook/d8096209-45f3-4825-9591-b83bfdc77b95

# Webhook custom headers (optional)
# For secured webhooks that require authentication headers
# Example: X-API-Config for n8n authentication
VITE_WEBHOOK_HEADER_NAME=X-API-Config
VITE_WEBHOOK_HEADER_VALUE=d2e539b6-25b6-4606-a6c2-10a47691179d
```

**Exemple sans header personnalisé** :
```env
VITE_WEBHOOK_URL=https://webhook.example.com/endpoint
VITE_WEBHOOK_HEADER_NAME=
VITE_WEBHOOK_HEADER_VALUE=
```

---

### **Option 2 : Interface Paramètres**

**Avantages** :
- ✅ Facile à modifier sans redémarrage
- ✅ Interface visuelle
- ✅ Activation/désactivation rapide

**Configuration** :

1. **Ouvrir les paramètres** :
   - Cliquez sur ⚙️
   - Connectez-vous (AdminDemo / 4dm1nD3m0)

2. **Configurer le webhook** :
   - **URL du Webhook** : `https://n8n.arkeup.com/webhook/...`
   - **Header Personnalisé (Optionnel)** :
     - **Nom** : `X-API-Config`
     - **Valeur** : `d2e539b6-25b6-4606-a6c2-10a47691179d`
   - **Activer le Webhook** : Toggle ON

3. **Sauvegarder**

---

## 📊 Priorité de Configuration

### **Ordre de Priorité**

```
1. Headers .env (VITE_WEBHOOK_HEADER_NAME/VALUE)
   ↓ (si vide)
2. Headers paramètres (webhookHeaderName/Value)
   ↓ (si vide)
3. Pas de header personnalisé (seulement Content-Type)
```

### **Exemple de Logique**

```typescript
// Prepare headers
const webhookHeaders: Record<string, string> = {
  'Content-Type': 'application/json',
};

// Add custom header if configured
// Priority: .env config > settings config
const customHeaderName = import.meta.env.VITE_WEBHOOK_HEADER_NAME || webhookHeaderName;
const customHeaderValue = import.meta.env.VITE_WEBHOOK_HEADER_VALUE || webhookHeaderValue;

if (customHeaderName && customHeaderValue) {
  webhookHeaders[customHeaderName] = customHeaderValue;
}
```

---

## 🔍 Exemples de Configuration

### **Exemple 1 : n8n avec X-API-Config**

**Fichier `.env`** :
```env
VITE_WEBHOOK_URL=https://n8n.arkeup.com/webhook/d8096209-45f3-4825-9591-b83bfdc77b95
VITE_WEBHOOK_HEADER_NAME=X-API-Config
VITE_WEBHOOK_HEADER_VALUE=d2e539b6-25b6-4606-a6c2-10a47691179d
```

**Requête envoyée** :
```http
POST https://n8n.arkeup.com/webhook/d8096209-45f3-4825-9591-b83bfdc77b95
Content-Type: application/json
X-API-Config: d2e539b6-25b6-4606-a6c2-10a47691179d

{
  "message": "Analyse ces données",
  "dataContext": "...",
  "history": []
}
```

---

### **Exemple 2 : Webhook avec Authorization Bearer**

**Fichier `.env`** :
```env
VITE_WEBHOOK_URL=https://api.example.com/webhook
VITE_WEBHOOK_HEADER_NAME=Authorization
VITE_WEBHOOK_HEADER_VALUE=Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Requête envoyée** :
```http
POST https://api.example.com/webhook
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

{
  "message": "...",
  "dataContext": "...",
  "history": []
}
```

---

### **Exemple 3 : Webhook avec API Key**

**Fichier `.env`** :
```env
VITE_WEBHOOK_URL=https://api.example.com/analyze
VITE_WEBHOOK_HEADER_NAME=X-API-Key
VITE_WEBHOOK_HEADER_VALUE=sk_live_51234567890abcdef
```

**Requête envoyée** :
```http
POST https://api.example.com/analyze
Content-Type: application/json
X-API-Key: sk_live_51234567890abcdef

{
  "message": "...",
  "dataContext": "...",
  "history": []
}
```

---

### **Exemple 4 : Webhook sans header personnalisé**

**Fichier `.env`** :
```env
VITE_WEBHOOK_URL=https://webhook.example.com/public
VITE_WEBHOOK_HEADER_NAME=
VITE_WEBHOOK_HEADER_VALUE=
```

**Requête envoyée** :
```http
POST https://webhook.example.com/public
Content-Type: application/json

{
  "message": "...",
  "dataContext": "...",
  "history": []
}
```

---

## 🔐 Configuration n8n avec X-API-Config

### **Étape 1 : Activer l'authentification dans n8n**

1. Ouvrez votre workflow n8n
2. Cliquez sur le nœud **Webhook**
3. Dans les paramètres :
   - **Authentication** : `Header Auth`
   - **Header Name** : `X-API-Config`
   - **Header Value** : Générez un UUID (ex: `d2e539b6-25b6-4606-a6c2-10a47691179d`)

### **Étape 2 : Configurer l'application**

**Option A : Fichier `.env`**
```env
VITE_WEBHOOK_URL=https://n8n.arkeup.com/webhook/d8096209-45f3-4825-9591-b83bfdc77b95
VITE_WEBHOOK_HEADER_NAME=X-API-Config
VITE_WEBHOOK_HEADER_VALUE=d2e539b6-25b6-4606-a6c2-10a47691179d
```

**Option B : Interface Paramètres**
- URL : `https://n8n.arkeup.com/webhook/d8096209-45f3-4825-9591-b83bfdc77b95`
- Header Nom : `X-API-Config`
- Header Valeur : `d2e539b6-25b6-4606-a6c2-10a47691179d`

### **Étape 3 : Tester**

1. Redémarrez le serveur (si vous avez modifié `.env`)
2. Envoyez un message dans le chat
3. Vérifiez dans n8n que le webhook a été appelé avec succès

---

## 📝 Fichiers Modifiés

### **1. `.env` et `.env.example`**
- Ajout de `VITE_WEBHOOK_HEADER_NAME`
- Ajout de `VITE_WEBHOOK_HEADER_VALUE`

### **2. `vite-env.d.ts`**
- Ajout des types TypeScript pour les nouvelles variables d'environnement

### **3. `App.tsx`**
- Ajout des états `webhookHeaderName` et `webhookHeaderValue`
- Modification de la logique d'envoi webhook pour inclure les headers personnalisés
- Passage des props au modal des paramètres

### **4. `components/AdminSettingsModal.tsx`**
- Ajout des champs pour configurer les headers personnalisés
- Sauvegarde dans localStorage
- Note informative si headers configurés dans `.env`

---

## ✅ Compatibilité

### **Webhooks Supportés**

- ✅ **Webhooks publics** (sans authentification)
- ✅ **Webhooks avec X-API-Config** (n8n)
- ✅ **Webhooks avec Authorization Bearer**
- ✅ **Webhooks avec X-API-Key**
- ✅ **Webhooks avec n'importe quel header personnalisé**

### **Rétrocompatibilité**

- ✅ Les webhooks existants sans headers personnalisés continuent de fonctionner
- ✅ Si les champs header sont vides, seul `Content-Type: application/json` est envoyé
- ✅ Pas de changement nécessaire pour les webhooks non sécurisés

---

## 🚀 Utilisation

### **Scénario 1 : Webhook n8n sécurisé (Recommandé)**

1. **Configurez `.env`** :
   ```env
   VITE_WEBHOOK_URL=https://n8n.arkeup.com/webhook/d8096209-45f3-4825-9591-b83bfdc77b95
   VITE_WEBHOOK_HEADER_NAME=X-API-Config
   VITE_WEBHOOK_HEADER_VALUE=d2e539b6-25b6-4606-a6c2-10a47691179d
   ```

2. **Redémarrez le serveur** :
   ```bash
   npm run dev
   ```

3. **Testez** : Envoyez un message dans le chat

---

### **Scénario 2 : Webhook public (sans authentification)**

1. **Configurez `.env`** :
   ```env
   VITE_WEBHOOK_URL=https://webhook.example.com/public
   VITE_WEBHOOK_HEADER_NAME=
   VITE_WEBHOOK_HEADER_VALUE=
   ```

2. **Redémarrez le serveur**

3. **Testez** : Envoyez un message dans le chat

---

### **Scénario 3 : Configuration via interface**

1. **Ouvrez les paramètres** (⚙️)
2. **Connectez-vous** (AdminDemo / 4dm1nD3m0)
3. **Configurez** :
   - URL du Webhook
   - Header Personnalisé (si nécessaire)
   - Activez le toggle
4. **Sauvegardez**
5. **Testez** : Envoyez un message dans le chat

---

## 🎉 Résultat

Votre application supporte maintenant :

- ✅ **Webhooks publics** (sans authentification)
- ✅ **Webhooks sécurisés** (avec headers personnalisés)
- ✅ **Configuration flexible** (.env ou interface)
- ✅ **Priorité intelligente** (.env > paramètres)
- ✅ **Rétrocompatibilité** (webhooks existants fonctionnent toujours)
- ✅ **Support n8n** (X-API-Config)
- ✅ **Support standard** (Authorization, X-API-Key, etc.)

---

**Profitez de vos webhooks sécurisés !** 🔐🚀

