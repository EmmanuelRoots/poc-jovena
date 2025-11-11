# 🔗 Webhook avec Base de Connaissances Complémentaire

## ✅ Résumé des Modifications

L'application permet maintenant d'utiliser **simultanément** le webhook avec Google Sheets et l'upload de fichiers comme base de connaissances complémentaire.

---

## 🎯 Fonctionnement

### **Avant** ❌

- Quand le webhook était actif, l'upload de fichiers et Google Sheets étaient **bloqués**
- Les utilisateurs ne pouvaient pas ajouter de contexte supplémentaire
- Le webhook recevait uniquement le message de l'utilisateur et l'historique

### **Après** ✅

- Le webhook reste **prioritaire** pour générer les réponses
- L'upload de fichiers et Google Sheets sont **toujours disponibles**
- Les données des fichiers/sheets sont **envoyées au webhook** comme contexte supplémentaire
- Le webhook peut utiliser ce contexte pour enrichir ses réponses
- L'agent dans l'application combine les réponses si nécessaire

---

## 🔧 Modifications Techniques

### **1. Suppression du Blocage dans `ChatInterface.tsx`**

#### **Avant** (ligne 257) :

```typescript
<button
  type="button"
  onClick={() => setIsDataSourceModalOpen(true)}
  disabled={isFormDisabled || isWebhookActive}  // ❌ Bloqué si webhook actif
  className={...}
>
```

#### **Après** (ligne 257) :

```typescript
<button
  type="button"
  onClick={() => setIsDataSourceModalOpen(true)}
  disabled={isFormDisabled}  // ✅ Plus de blocage webhook
  className={...}
>
```

**Résultat** : Le bouton d'ajout de sources de données est toujours accessible, même quand le webhook est actif.

---

### **2. Suppression du Blocage dans `DataSourceInput.tsx`**

#### **Avant** (ligne 374) :

```typescript
<div 
  onDragEnter={isWebhookActive ? undefined : handleDragEnter}
  onDragLeave={isWebhookActive ? undefined : handleDragLeave}
  onDragOver={isWebhookActive ? undefined : handleDragOver}
  onDrop={isWebhookActive ? undefined : handleDrop}
  className={`... ${isWebhookActive ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}
  onClick={() => !isWebhookActive && document.getElementById("file-upload")?.click()}
>
  <input 
    id="file-upload" 
    type="file" 
    className="hidden" 
    onChange={handleFileChange} 
    accept="..." 
    multiple 
    disabled={isWebhookActive}  // ❌ Bloqué si webhook actif
  />
  {isWebhookActive ? (
    <p className="text-gray-400 font-semibold">
      Téléversement de fichiers désactivé (Webhook actif)
    </p>
  ) : (
    // ...
  )}
</div>
```

#### **Après** (ligne 374) :

```typescript
<div 
  onDragEnter={handleDragEnter}
  onDragLeave={handleDragLeave}
  onDragOver={handleDragOver}
  onDrop={handleDrop}
  className={`... cursor-pointer`}  // ✅ Toujours cliquable
  onClick={() => document.getElementById("file-upload")?.click()}
>
  <input 
    id="file-upload" 
    type="file" 
    className="hidden" 
    onChange={handleFileChange} 
    accept="..." 
    multiple 
    // ✅ Plus de disabled
  />
  <p className={`font-semibold ${...}`}>
    <span className={...}>Téléversez des fichiers</span> ou glissez-déposez
  </p>
  <p className={`text-xs mt-1 ${...}`}>
    CSV, Excel, PDF, Word, Images, etc.
  </p>
  {isWebhookActive && (
    <p className={`text-xs mt-2 px-3 py-1 rounded-full ${...}`}>
      💡 Les fichiers seront envoyés comme contexte au webhook
    </p>
  )}
</div>
```

**Résultat** : 
- L'upload de fichiers est toujours disponible
- Un message informatif indique que les fichiers seront envoyés au webhook
- Le drag & drop fonctionne normalement

---

### **3. Envoi du Contexte au Webhook (déjà implémenté)**

Dans `App.tsx` (lignes 225-264), le contexte est déjà envoyé au webhook :

```typescript
// Préparer le contexte des données
let dataContext = '';
if (activeConv.fileData) {
    dataContext += `--- START OF FILE DATA ---\n${activeConv.fileData}\n--- END OF FILE DATA ---\n\n`;
}
if (activeConv.sheetData) {
    dataContext += `--- START OF GOOGLE SHEET DATA ---\n${activeConv.sheetData}\n--- END OF GOOGLE SHEET DATA ---\n\n`;
}

// Envoyer au webhook avec le contexte
if (shouldUseWebhook) {
  const webhookResponse = await fetch(effectiveWebhookUrl, {
    method: 'POST',
    headers: webhookHeaders,
    body: JSON.stringify({
      message,           // Question de l'utilisateur
      dataContext,       // ✅ Contexte des fichiers/sheets
      history: updatedMessages,  // Historique de conversation
    }),
  });
  
  // Récupérer et reformater la réponse
  const webhookData = await webhookResponse.json();
  const rawWebhookResponse = webhookData.response || JSON.stringify(webhookData);
  responseContent = await reformatWithGemini(rawWebhookResponse, theme);
}
```

**Résultat** : Le webhook reçoit toujours le contexte complet (fichiers + sheets + historique).

---

## 📊 Flux de Données

### **Schéma du flux** :

```
┌─────────────────────────────────────────────────────────────┐
│                      UTILISATEUR                             │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│              SOURCES DE DONNÉES (toujours actives)          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │ Google Sheets│  │Upload Fichier│  │  PostgreSQL  │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    CONTEXTE COMBINÉ                          │
│  • Message utilisateur                                       │
│  • Données fichiers (fileData)                              │
│  • Données Google Sheets (sheetData)                        │
│  • Historique conversation                                   │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
                    ┌─────────────────┐
                    │  Webhook actif? │
                    └─────────────────┘
                       │           │
                  OUI  │           │  NON
                       ▼           ▼
            ┌──────────────┐  ┌──────────────┐
            │   WEBHOOK    │  │ GEMINI API   │
            │   (n8n)      │  │ (direct)     │
            └──────────────┘  └──────────────┘
                       │           │
                       └─────┬─────┘
                             ▼
                  ┌──────────────────┐
                  │  REFORMATAGE     │
                  │  avec Gemini     │
                  └──────────────────┘
                             ▼
                  ┌──────────────────┐
                  │  RÉPONSE HTML    │
                  │  élégante        │
                  └──────────────────┘
                             ▼
                  ┌──────────────────┐
                  │   UTILISATEUR    │
                  └──────────────────┘
```

---

## 🎯 Cas d'Usage

### **Cas 1 : Webhook seul**

**Configuration** :
- Webhook actif : ✅
- Fichiers uploadés : ❌
- Google Sheets : ❌

**Résultat** :
```json
{
  "message": "Quelle est la tendance des ventes ?",
  "dataContext": "",
  "history": [...]
}
```

Le webhook reçoit uniquement le message et l'historique.

---

### **Cas 2 : Webhook + Fichier Excel**

**Configuration** :
- Webhook actif : ✅
- Fichiers uploadés : ✅ (ventes.xlsx)
- Google Sheets : ❌

**Résultat** :
```json
{
  "message": "Quelle est la tendance des ventes ?",
  "dataContext": "--- START OF FILE DATA ---\nProduit,Janvier,Février,Mars\nProduit A,1000,1200,1500\n...\n--- END OF FILE DATA ---\n\n",
  "history": [...]
}
```

Le webhook reçoit le message, le contenu du fichier Excel et l'historique.

---

### **Cas 3 : Webhook + Google Sheets**

**Configuration** :
- Webhook actif : ✅
- Fichiers uploadés : ❌
- Google Sheets : ✅ (Feuille de ventes)

**Résultat** :
```json
{
  "message": "Quelle est la tendance des ventes ?",
  "dataContext": "--- START OF GOOGLE SHEET DATA ---\nProduit,Janvier,Février,Mars\nProduit A,1000,1200,1500\n...\n--- END OF GOOGLE SHEET DATA ---\n\n",
  "history": [...]
}
```

Le webhook reçoit le message, le contenu de la Google Sheet et l'historique.

---

### **Cas 4 : Webhook + Fichier + Google Sheets**

**Configuration** :
- Webhook actif : ✅
- Fichiers uploadés : ✅ (rapport.pdf)
- Google Sheets : ✅ (Feuille de ventes)

**Résultat** :
```json
{
  "message": "Compare les données du rapport avec la feuille",
  "dataContext": "--- START OF FILE DATA ---\n[Contenu du PDF]\n--- END OF FILE DATA ---\n\n--- START OF GOOGLE SHEET DATA ---\n[Contenu de la Sheet]\n--- END OF GOOGLE SHEET DATA ---\n\n",
  "history": [...]
}
```

Le webhook reçoit le message, le contenu du PDF, le contenu de la Google Sheet et l'historique.

---

## 🔄 Workflow n8n Recommandé

### **Structure du workflow** :

```
┌─────────────────────────────────────────────────────────────┐
│  1. Webhook Trigger                                          │
│     • Reçoit : message, dataContext, history                │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│  2. Vérifier si dataContext existe                          │
│     • Si oui : utiliser comme contexte supplémentaire       │
│     • Si non : utiliser uniquement le message               │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│  3. Appeler votre IA/Service                                │
│     • Envoyer : message + dataContext + history             │
│     • Exemples : OpenAI, Claude, Gemini, RAG, etc.         │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│  4. Respond to Webhook                                       │
│     • Retourner : { "response": "..." }                     │
└─────────────────────────────────────────────────────────────┘
```

### **Exemple de code n8n (Function node)** :

```javascript
// Récupérer les données du webhook
const message = $input.item.json.message;
const dataContext = $input.item.json.dataContext || '';
const history = $input.item.json.history || [];

// Construire le prompt complet
let fullPrompt = '';

if (dataContext) {
  fullPrompt += `CONTEXTE DES DONNÉES:\n${dataContext}\n\n`;
}

fullPrompt += `HISTORIQUE:\n${JSON.stringify(history, null, 2)}\n\n`;
fullPrompt += `QUESTION:\n${message}`;

// Retourner pour le nœud suivant
return {
  json: {
    prompt: fullPrompt,
    originalMessage: message,
    hasContext: !!dataContext
  }
};
```

---

## 💡 Avantages

### **Pour l'utilisateur** :

1. ✅ **Flexibilité maximale** - Peut combiner plusieurs sources de données
2. ✅ **Pas de limitation** - Toutes les fonctionnalités restent accessibles
3. ✅ **Contexte enrichi** - Le webhook reçoit plus d'informations
4. ✅ **Expérience fluide** - Pas de changement de comportement

### **Pour le webhook** :

1. ✅ **Contexte complet** - Reçoit toutes les données nécessaires
2. ✅ **Priorité garantie** - Toujours utilisé en premier
3. ✅ **Flexibilité** - Peut choisir d'utiliser ou non le contexte
4. ✅ **Compatibilité** - Fonctionne avec ou sans contexte

---

## 🎨 Interface Utilisateur

### **Indicateur visuel** :

Quand le webhook est actif ET que l'utilisateur ajoute des fichiers, un message informatif s'affiche :

```
┌─────────────────────────────────────────────────────────┐
│  📁 Téléversez des fichiers ou glissez-déposez          │
│  CSV, Excel, PDF, Word, Images, etc.                    │
│                                                          │
│  💡 Les fichiers seront envoyés comme contexte au       │
│     webhook                                              │
└─────────────────────────────────────────────────────────┘
```

Cela informe l'utilisateur que :
- Les fichiers sont acceptés
- Ils seront utilisés comme contexte supplémentaire
- Le webhook les recevra

---

## 📝 Résumé des Changements

### **Fichiers modifiés** :

1. **`components/ChatInterface.tsx`** (ligne 257)
   - ✅ Suppression de `|| isWebhookActive` dans la condition `disabled`

2. **`components/DataSourceInput.tsx`** (lignes 373-384)
   - ✅ Suppression des conditions `isWebhookActive ? undefined : ...`
   - ✅ Suppression de `disabled={isWebhookActive}`
   - ✅ Suppression du message "Téléversement désactivé"
   - ✅ Ajout du message informatif "Les fichiers seront envoyés comme contexte"

3. **`App.tsx`** (lignes 225-264)
   - ✅ Déjà implémenté : envoi du contexte au webhook

---

## 🚀 Résultat Final

Votre application permet maintenant :

- ✅ **Webhook prioritaire** - Utilisé en premier pour générer les réponses
- ✅ **Sources de données toujours actives** - Upload et Google Sheets disponibles
- ✅ **Contexte enrichi** - Fichiers/sheets envoyés au webhook
- ✅ **Flexibilité maximale** - Combinaison de plusieurs sources
- ✅ **Expérience utilisateur améliorée** - Pas de blocage frustrant
- ✅ **Compatibilité totale** - Fonctionne avec ou sans contexte

---

**Le webhook reçoit maintenant une base de connaissances complète !** 🎉🔗

