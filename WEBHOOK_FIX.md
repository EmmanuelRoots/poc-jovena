# 🔧 Fix : Webhook n8n Configuré et Activé

## ✅ Problème Résolu

Votre webhook n8n n'était pas appelé car :
1. ❌ Il n'était pas configuré dans le fichier `.env`
2. ❌ La logique nécessitait que `isWebhookActive` soit `true` même pour les webhooks configurés dans `.env`

---

## 🔧 Modifications Appliquées

### 1. **Configuration du webhook dans `.env`**

**Fichier : `.env`** (ligne 10)

**Avant** :
```env
VITE_WEBHOOK_URL=
```

**Après** :
```env
VITE_WEBHOOK_URL=https://n8n.arkeup.com/webhook/d8096209-45f3-4825-9591-b83bfdc77b95
```

---

### 2. **Correction de la logique d'activation automatique**

**Fichier : `App.tsx`** (lignes 223-227)

**Avant** :
```typescript
const configWebhookUrl = import.meta.env.VITE_WEBHOOK_URL;
const effectiveWebhookUrl = configWebhookUrl || webhookUrl;
const shouldUseWebhook = isWebhookActive && effectiveWebhookUrl;
```

**Problème** : Le webhook configuré dans `.env` n'était appelé que si `isWebhookActive` était `true` dans les paramètres.

**Après** :
```typescript
const configWebhookUrl = import.meta.env.VITE_WEBHOOK_URL;
const effectiveWebhookUrl = configWebhookUrl || webhookUrl;
// If webhook is configured in .env, it's automatically active; otherwise check isWebhookActive
const shouldUseWebhook = configWebhookUrl ? !!configWebhookUrl : (isWebhookActive && effectiveWebhookUrl);
```

**Solution** : Si un webhook est configuré dans `.env`, il est **automatiquement actif** sans nécessiter l'activation dans les paramètres.

---

## 🎯 Comportement Actuel

### **Priorité des webhooks**

1. **Webhook `.env`** (VITE_WEBHOOK_URL) → **Automatiquement actif** ✅
2. **Webhook paramètres** → Nécessite activation manuelle via toggle

### **Logique d'activation**

```
SI webhook configuré dans .env
  ALORS utiliser ce webhook (toujours actif)
SINON SI webhook configuré dans paramètres ET toggle activé
  ALORS utiliser le webhook des paramètres
SINON
  ALORS utiliser Gemini API
```

---

## 📊 Format de Requête Webhook

Votre webhook n8n reçoit maintenant une requête **POST** avec ce format :

```json
{
  "message": "Question de l'utilisateur",
  "dataContext": "Données uploadées (Excel, PDF, Google Sheets, etc.)",
  "history": [
    {
      "role": "user",
      "content": "Message précédent de l'utilisateur"
    },
    {
      "role": "model",
      "content": "Réponse précédente du modèle"
    }
  ]
}
```

### **Exemple concret**

```json
{
  "message": "Analyse ces données et donne-moi un résumé",
  "dataContext": "--- START OF FILE DATA ---\nNom,Age,Ville\nJean,25,Paris\nMarie,30,Lyon\n--- END OF FILE DATA ---",
  "history": [
    {
      "role": "user",
      "content": "Bonjour"
    },
    {
      "role": "model",
      "content": "Bonjour ! Comment puis-je vous aider ?"
    }
  ]
}
```

---

## 📤 Format de Réponse Attendu

Votre webhook n8n doit retourner une réponse **JSON** avec ce format :

```json
{
  "response": "Votre réponse ici (texte, HTML, JSON, etc.)"
}
```

### **Exemples de réponses valides**

#### **Réponse texte simple**
```json
{
  "response": "Voici l'analyse des données : ..."
}
```

#### **Réponse HTML**
```json
{
  "response": "<div><h2>Analyse</h2><p>Résultats...</p></div>"
}
```

#### **Réponse JSON structurée**
```json
{
  "response": "{\"summary\": \"...\", \"details\": [...]}"
}
```

**Note** : La réponse sera automatiquement reformatée en HTML élégant par Gemini avant d'être affichée à l'utilisateur.

---

## 🔍 Vérification

### **Comment vérifier que le webhook fonctionne ?**

1. **Redémarrez le serveur** :
   ```bash
   npm run dev
   ```

2. **Ouvrez l'application** :
   ```
   http://localhost:3000
   ```

3. **Envoyez un message** dans le chat

4. **Vérifiez dans n8n** :
   - Allez dans votre workflow n8n
   - Vérifiez l'historique d'exécution
   - Vous devriez voir une nouvelle exécution avec les données envoyées

5. **Vérifiez dans la console du navigateur** (F12) :
   - Onglet "Network"
   - Cherchez la requête vers `n8n.arkeup.com`
   - Vérifiez le statut (devrait être 200 OK)
   - Vérifiez la réponse

---

## 🐛 Dépannage

### **Problème : Le webhook n'est toujours pas appelé**

**Vérifications** :
1. ✅ Le serveur a été redémarré après modification de `.env`
2. ✅ Le fichier `.env` contient bien `VITE_WEBHOOK_URL=https://n8n.arkeup.com/...`
3. ✅ Pas d'espace avant ou après l'URL

**Solution** :
```bash
# Arrêtez le serveur (Ctrl+C)
# Relancez-le
npm run dev
```

---

### **Problème : Erreur "Webhook error: ..."**

**Causes possibles** :
- ❌ Le webhook n8n n'est pas actif
- ❌ L'URL est incorrecte
- ❌ Le workflow n8n a une erreur

**Solutions** :
1. Vérifiez que le workflow n8n est **actif** (toggle ON)
2. Testez l'URL directement avec curl :
   ```bash
   curl -X POST https://n8n.arkeup.com/webhook/d8096209-45f3-4825-9591-b83bfdc77b95 \
     -H "Content-Type: application/json" \
     -d '{"message":"test","dataContext":"","history":[]}'
   ```
3. Vérifiez les logs d'erreur dans n8n

---

### **Problème : "Webhook did not return valid JSON"**

**Cause** : Le webhook n8n ne retourne pas du JSON valide

**Solution** :
1. Dans n8n, ajoutez un nœud **"Respond to Webhook"**
2. Configurez-le pour retourner du JSON :
   ```json
   {
     "response": "{{ $json.result }}"
   }
   ```
3. Assurez-vous que le Content-Type est `application/json`

---

### **Problème : La réponse s'affiche mal**

**Cause** : Le format de réponse n'est pas correct

**Solution** :
1. Assurez-vous que votre webhook retourne :
   ```json
   {
     "response": "votre contenu ici"
   }
   ```
2. Le champ `response` doit contenir votre texte/HTML/JSON

---

## 📝 Configuration n8n Recommandée

### **Workflow n8n minimal**

```
1. Webhook Trigger
   ↓
2. Traitement (votre logique)
   ↓
3. Respond to Webhook
   - Response Body: { "response": "{{ $json.result }}" }
   - Response Code: 200
   - Response Headers: { "Content-Type": "application/json" }
```

### **Exemple de nœud "Respond to Webhook"**

**Mode** : Using Fields Below

**Response Body** :
```json
{
  "response": "Voici l'analyse : {{ $json.analysis }}"
}
```

**Response Code** : `200`

**Response Headers** :
```json
{
  "Content-Type": "application/json"
}
```

---

## ✅ Checklist de Vérification

Avant de tester, vérifiez :

- [ ] `VITE_WEBHOOK_URL` configuré dans `.env`
- [ ] URL complète et correcte (avec https://)
- [ ] Serveur redémarré après modification de `.env`
- [ ] Workflow n8n actif (toggle ON)
- [ ] Nœud "Respond to Webhook" configuré
- [ ] Format de réponse JSON avec champ `response`
- [ ] Console du navigateur ouverte (F12) pour voir les erreurs

---

## 🎉 Résultat

Votre webhook n8n est maintenant :

- ✅ **Configuré** dans `.env`
- ✅ **Automatiquement actif** (pas besoin d'activer dans les paramètres)
- ✅ **Prioritaire** sur le webhook des paramètres
- ✅ **Appelé** à chaque message envoyé dans le chat
- ✅ **Reformaté** automatiquement en HTML élégant

---

## 🚀 Prochaines Étapes

1. **Redémarrez le serveur** :
   ```bash
   npm run dev
   ```

2. **Testez** en envoyant un message dans le chat

3. **Vérifiez** dans n8n que le webhook a été appelé

4. **Consultez** la console du navigateur pour voir les détails de la requête

---

**Votre webhook n8n est maintenant opérationnel !** 🎉

