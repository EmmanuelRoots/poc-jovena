# 🎨 Formatage Automatique des Réponses Webhook

## 📋 Vue d'ensemble

L'application reformate maintenant automatiquement toutes les réponses provenant du webhook en HTML élégant et moderne, en utilisant l'IA Gemini pour créer une présentation visuelle cohérente avec le thème actif (dark/light).

---

## ✨ Fonctionnalités

### 1. **Reformatage Intelligent**
Lorsqu'un webhook est actif et retourne une réponse, l'application :
1. ✅ Reçoit la réponse brute du webhook (texte, JSON, etc.)
2. ✅ Envoie cette réponse à Gemini pour reformatage
3. ✅ Gemini génère du HTML élégant avec Tailwind CSS
4. ✅ Le HTML est adapté au thème actif (dark/light)
5. ✅ L'utilisateur voit une réponse magnifiquement formatée

### 2. **Adaptation au Thème**
Le formatage s'adapte automatiquement au thème :

#### **Thème Dark** 🌙
- Fond : Gradients gris foncé (`from-gray-900 via-gray-800 to-gray-900`)
- Texte : Gris clair (`text-gray-100`)
- Accents : Cyan (`text-cyan-400`)
- Bordures : Gris foncé (`border-gray-700`)
- Cartes : Glassmorphism avec `bg-gray-800/50 backdrop-blur-sm`
- Titres : Gradient cyan → bleu (`from-cyan-400 to-blue-500`)

#### **Thème Light** ☀️
- Fond : Gradients gris clair (`from-gray-50 via-white to-gray-50`)
- Texte : Gris foncé (`text-gray-900`)
- Accents : Bleu (`text-blue-600`)
- Bordures : Gris clair (`border-gray-300`)
- Cartes : Blanc semi-transparent (`bg-white/80 backdrop-blur-sm`)
- Titres : Gradient bleu → indigo (`from-blue-600 to-indigo-600`)

### 3. **Principes de Design**
Le formatage suit ces principes :
- ✅ **Moderne et épuré** : Design minimaliste et élégant
- ✅ **Coins arrondis** : `rounded-xl`, `rounded-2xl`
- ✅ **Ombres subtiles** : `shadow-lg`, `shadow-xl`
- ✅ **Gradients** : Pour un aspect visuel attrayant
- ✅ **Espacement** : Padding et marges appropriés
- ✅ **Lisibilité** : Contenu bien structuré
- ✅ **Icônes/Emojis** : Pour améliorer la compréhension
- ✅ **Responsive** : S'adapte à tous les écrans
- ✅ **Hover effects** : Animations au survol

---

## 🔧 Implémentation Technique

### Fichier : `services/geminiService.ts`

#### Fonction : `reformatWithGemini(text: string, theme: "light" | "dark")`

**Paramètres** :
- `text` : La réponse brute du webhook (texte, JSON, etc.)
- `theme` : Le thème actif (`"dark"` ou `"light"`)

**Retour** :
- HTML formaté avec Tailwind CSS

**Processus** :
1. Définit les couleurs selon le thème
2. Crée un prompt détaillé pour Gemini avec :
   - Instructions de style spécifiques au thème
   - Principes de design modernes
   - Format de sortie (HTML pur, sans markdown)
   - Structure de contenu (tableaux, listes, cartes, etc.)
3. Envoie la réponse brute à Gemini
4. Nettoie le HTML retourné (supprime les balises markdown si présentes)
5. Retourne le HTML formaté

**Gestion des erreurs** :
Si le reformatage échoue, affiche :
- Un message d'erreur élégant
- Un élément `<details>` permettant de voir la réponse brute

---

## 📝 Exemple d'utilisation

### Dans `App.tsx` (ligne 226)

```typescript
if (isWebhookActive && webhookUrl) {
  // Envoi au webhook
  const webhookResponse = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message,
      dataContext,
      history: updatedMessages,
    }),
  });

  // Récupération de la réponse
  const webhookData = await webhookResponse.json();
  const rawWebhookResponse = webhookData.response || JSON.stringify(webhookData);
  
  // ✨ REFORMATAGE AUTOMATIQUE ✨
  responseContent = await reformatWithGemini(rawWebhookResponse, theme);
}
```

---

## 🎯 Cas d'usage

### 1. **Réponse Texte Simple**
**Entrée** :
```
Voici les résultats de l'analyse : 
- Total des ventes : 150 000€
- Croissance : +15%
- Meilleur produit : Produit A
```

**Sortie** : HTML avec titre gradient, liste stylée, badges colorés

### 2. **Réponse JSON**
**Entrée** :
```json
{
  "status": "success",
  "data": {
    "sales": 150000,
    "growth": 15,
    "top_product": "Produit A"
  }
}
```

**Sortie** : Cartes élégantes avec glassmorphism, icônes, gradients

### 3. **Réponse avec Tableau**
**Entrée** :
```
Produit | Ventes | Croissance
A       | 50000  | +20%
B       | 40000  | +10%
C       | 60000  | +25%
```

**Sortie** : Tableau HTML stylé avec hover effects, bordures arrondies

---

## 🚀 Avantages

1. ✅ **Cohérence visuelle** : Toutes les réponses ont le même style
2. ✅ **Adaptation automatique** : S'adapte au thème actif
3. ✅ **Meilleure lisibilité** : HTML structuré et élégant
4. ✅ **Expérience utilisateur** : Interface moderne et professionnelle
5. ✅ **Flexibilité** : Fonctionne avec tout type de réponse (texte, JSON, tableaux)
6. ✅ **Gestion d'erreurs** : Affichage élégant même en cas d'échec

---

## 🔍 Détails Techniques

### Prompt Gemini

Le prompt envoyé à Gemini contient :
- **Règles de style** : Classes Tailwind spécifiques au thème
- **Principes de design** : Moderne, épuré, responsive
- **Format de sortie** : HTML pur sans markdown
- **Structure de contenu** : Instructions pour tableaux, listes, cartes

### Nettoyage du HTML

```typescript
// Supprime les balises markdown si présentes
htmlContent = htmlContent.replace(/```html\n?/g, '').replace(/```\n?/g, '');
```

### Fallback en cas d'erreur

```html
<div class="[classes-theme] p-6 rounded-2xl shadow-xl border backdrop-blur-sm">
    <p class="font-bold [accent-color] mb-2">⚠️ Erreur de Formatage</p>
    <p>Désolé, une erreur s'est produite lors du formatage de la réponse.</p>
    <details class="mt-4">
        <summary class="cursor-pointer [accent-color] hover:underline">Voir la réponse brute</summary>
        <pre class="mt-2 p-4 [bg-color] rounded-lg overflow-auto text-sm">[réponse brute]</pre>
    </details>
</div>
```

---

## 📊 Flux de Données

```
Utilisateur envoie un message
         ↓
App.tsx : handleSendMessage()
         ↓
Webhook actif ? 
         ↓ OUI
Envoi au webhook
         ↓
Réception réponse brute
         ↓
reformatWithGemini(réponse, theme)
         ↓
Gemini génère HTML élégant
         ↓
Nettoyage du HTML
         ↓
Affichage dans ChatInterface
         ↓
Utilisateur voit réponse formatée ✨
```

---

## 🎨 Exemples de Classes Tailwind Utilisées

### Thème Dark
```css
bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900
text-gray-100
text-cyan-400
border-gray-700
bg-gray-800/50 backdrop-blur-sm
text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500
```

### Thème Light
```css
bg-gradient-to-br from-gray-50 via-white to-gray-50
text-gray-900
text-blue-600
border-gray-300
bg-white/80 backdrop-blur-sm
text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600
```

---

## ✅ Résumé

Cette fonctionnalité transforme automatiquement toutes les réponses webhook en HTML élégant et moderne, adapté au thème actif, offrant une expérience utilisateur cohérente et professionnelle. 🚀

