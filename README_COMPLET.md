# 🚀 Assistant d'Analyse Gemini - Guide Complet

## 📋 Vue d'ensemble

**Assistant d'Analyse Gemini** est une application web React moderne qui permet d'analyser des données en utilisant l'IA Google Gemini. L'application offre une interface chat élégante avec support multi-formats, webhook personnalisé, et un système d'authentification pour les paramètres admin.

---

## ✨ Fonctionnalités Principales

### 🎨 **Interface Moderne**
- ✅ **Thème Dark/Light** : Basculement fluide entre les thèmes
- ✅ **Design épuré** : Glassmorphism, gradients, animations
- ✅ **Responsive** : S'adapte à tous les écrans (mobile, tablette, desktop)
- ✅ **Scrollbar personnalisée** : Style élégant avec gradients

### 💬 **Chat Intelligent**
- ✅ **Interface conversationnelle** : Bulles de messages stylées
- ✅ **Historique des conversations** : Sidebar avec liste des chats
- ✅ **Gestion multi-conversations** : Créer, sélectionner, supprimer
- ✅ **Réponses HTML** : Formatage élégant des réponses IA
- ✅ **Loading states** : Indicateurs de chargement animés

### 📊 **Analyse de Données**
- ✅ **Multi-formats** : Excel, PDF, DOCX, images (OCR)
- ✅ **Google Sheets** : Intégration directe
- ✅ **Contexte de données** : Analyse basée sur les fichiers uploadés
- ✅ **Visualisations** : Support Chart.js pour graphiques

### 🔌 **Webhook Personnalisé**
- ✅ **Backend custom** : Connectez votre propre API
- ✅ **Reformatage automatique** : Les réponses webhook sont reformatées en HTML élégant
- ✅ **Adaptation au thème** : HTML généré selon le thème actif
- ✅ **Gestion d'erreurs** : Affichage élégant avec fallback

### 🔐 **Authentification Admin**
- ✅ **Protection des paramètres** : Accès sécurisé aux settings
- ✅ **Modal de connexion** : Interface élégante et moderne
- ✅ **Session temporaire** : Expiration après 1 heure
- ✅ **Configuration flexible** : Identifiants via variables d'environnement

---

## 🛠️ Technologies

- **React 18.2.0** : Framework UI
- **TypeScript** : Typage statique
- **Vite 6.4.1** : Build tool ultra-rapide
- **Tailwind CSS v4.1.16** : Framework CSS moderne
- **Google Gemini API** : IA pour analyse et formatage
- **PostCSS** : Traitement CSS

---

## 📦 Installation

### Prérequis
- Node.js (v16 ou supérieur)
- npm ou yarn
- Clé API Google Gemini

### Étapes

1. **Cloner le projet**
   ```bash
   git clone <votre-repo>
   cd AssistantAnalyse
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Configurer les variables d'environnement**
   
   Créez un fichier `.env` à la racine :
   ```env
   VITE_API_KEY=votre_clé_api_gemini
   
   # Admin credentials (DEMO ONLY)
   VITE_ADMIN_LOGIN=AdminDemo
   VITE_ADMIN_PASSWORD=4dm1nD3m0
   ```

4. **Lancer le serveur de développement**
   ```bash
   npm run dev
   ```

5. **Ouvrir l'application**
   ```
   http://localhost:3000
   ```

---

## 🎯 Utilisation

### 1. **Démarrer une Conversation**
- L'application démarre avec un nouveau chat
- Tapez votre question dans la zone de saisie
- Appuyez sur Entrée ou cliquez sur le bouton d'envoi

### 2. **Uploader des Données**
- Cliquez sur l'icône 📎 (trombone)
- Choisissez votre source :
  - **Fichier local** : Excel, PDF, DOCX, images
  - **Google Sheets** : Connectez votre feuille
- Les données sont analysées et utilisées comme contexte

### 3. **Gérer les Conversations**
- **Nouveau chat** : Bouton "+" dans la sidebar
- **Sélectionner** : Cliquez sur une conversation
- **Supprimer** : Bouton 🗑️ sur chaque conversation
- **Historique** : Toutes les conversations sont sauvegardées

### 4. **Changer le Thème**
- Cliquez sur l'icône 🌙/☀️ en haut à droite
- Basculement instantané entre dark et light
- Préférence sauvegardée dans localStorage

### 5. **Accéder aux Paramètres**
- Cliquez sur l'icône ⚙️ (Settings)
- **Première fois** : Modal de connexion s'affiche
  - Login : `AdminDemo`
  - Password : `4dm1nD3m0`
- **Après authentification** : Accès direct pendant 1 heure
- **Paramètres disponibles** :
  - URL du webhook
  - Activation/désactivation du webhook
  - Toggle du thème

---

## 🔌 Configuration Webhook

### Activer le Webhook

1. **Se connecter** aux paramètres (voir ci-dessus)
2. **Entrer l'URL** de votre webhook
3. **Activer** le toggle "Activer le Webhook"
4. **Enregistrer**

### Format de Requête

Votre webhook recevra une requête POST avec :
```json
{
  "message": "Question de l'utilisateur",
  "dataContext": "Données uploadées (Excel, PDF, etc.)",
  "history": [
    {
      "role": "user",
      "content": "Message précédent"
    },
    {
      "role": "model",
      "content": "Réponse précédente"
    }
  ]
}
```

### Format de Réponse

Votre webhook doit retourner :
```json
{
  "response": "Votre réponse (texte, JSON, HTML, etc.)"
}
```

**Note** : La réponse sera automatiquement reformatée en HTML élégant par Gemini !

---

## 📚 Documentation Détaillée

### Fichiers de Documentation

1. **[AUTHENTICATION.md](AUTHENTICATION.md)** : Système d'authentification complet
2. **[WEBHOOK_FORMATTING.md](WEBHOOK_FORMATTING.md)** : Reformatage des réponses webhook
3. **[DESIGN_MODERNE.md](DESIGN_MODERNE.md)** : Détails du design UI
4. **[ARCHITECTURE_UI.md](ARCHITECTURE_UI.md)** : Architecture des composants

### Structure du Projet

```
AssistantAnalyse/
├── components/
│   ├── AdminLoginModal.tsx      # Modal de connexion
│   ├── AdminSettingsModal.tsx   # Modal des paramètres
│   ├── ChatInterface.tsx        # Interface de chat
│   ├── HistorySidebar.tsx       # Sidebar historique
│   ├── ThemeToggle.tsx          # Toggle thème
│   ├── DataSourceInput.tsx      # Upload de données
│   └── ...
├── services/
│   └── geminiService.ts         # Service Gemini API
├── App.tsx                      # Composant principal
├── index.tsx                    # Point d'entrée
├── index.css                    # Styles globaux
├── types.ts                     # Types TypeScript
├── .env                         # Variables d'environnement
└── ...
```

---

## 🎨 Personnalisation

### Changer les Couleurs

**Thème Dark** (dans `services/geminiService.ts`) :
```typescript
const themeColors = {
  bg: "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900",
  text: "text-gray-100",
  accent: "text-cyan-400",
  // ...
};
```

**Thème Light** :
```typescript
const themeColors = {
  bg: "bg-gradient-to-br from-gray-50 via-white to-gray-50",
  text: "text-gray-900",
  accent: "text-blue-600",
  // ...
};
```

### Modifier les Identifiants Admin

Dans `.env` :
```env
VITE_ADMIN_LOGIN=VotreLogin
VITE_ADMIN_PASSWORD=VotreMotDePasse
```

### Changer la Durée de Session

Dans `App.tsx`, fonction `isAuthenticated()` :
```typescript
const oneHour = 60 * 60 * 1000; // Modifier cette valeur
```

---

## 🔍 Dépannage

### Problème : Styles Tailwind ne s'appliquent pas

**Solution** :
1. Vérifiez que `index.css` est importé dans `index.tsx`
2. Vérifiez `postcss.config.js` :
   ```javascript
   export default {
     plugins: {
       '@tailwindcss/postcss': {},
       autoprefixer: {},
     },
   }
   ```
3. Redémarrez le serveur : `npm run dev`

### Problème : Erreur "VITE_API_KEY not set"

**Solution** :
1. Créez le fichier `.env` à la racine
2. Ajoutez : `VITE_API_KEY=votre_clé_api`
3. Redémarrez le serveur

### Problème : Webhook ne fonctionne pas

**Solution** :
1. Vérifiez l'URL du webhook (doit être accessible)
2. Vérifiez que le webhook retourne du JSON valide
3. Consultez la console du navigateur pour les erreurs

---

## 🚀 Déploiement

### Build de Production

```bash
npm run build
```

Les fichiers sont générés dans le dossier `dist/`.

### Déploiement sur Vercel

```bash
npm install -g vercel
vercel
```

### Déploiement sur Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod
```

**Important** : N'oubliez pas de configurer les variables d'environnement sur votre plateforme de déploiement !

---

## ⚠️ Sécurité

### Pour la Démo
✅ Les identifiants dans `.env` sont acceptables pour une démo locale.

### Pour la Production
❌ **Ne jamais** :
- Commiter le fichier `.env` dans Git
- Utiliser des identifiants en clair côté client
- Valider uniquement côté client

✅ **Recommandé** :
- Backend avec API d'authentification
- Tokens JWT
- Hash des mots de passe (bcrypt)
- HTTPS obligatoire
- Rate limiting

---

## 📊 Fonctionnalités Avancées

### Reformatage Automatique des Réponses

Toutes les réponses (Gemini ou webhook) sont formatées en HTML élégant avec :
- Gradients adaptés au thème
- Glassmorphism pour les cartes
- Tableaux stylés
- Listes élégantes
- Icônes et emojis
- Hover effects

### Gestion de l'Historique

- Sauvegarde automatique dans `localStorage`
- Persistance entre les sessions
- Suppression individuelle des conversations
- Titre automatique basé sur le premier message

### Adaptation Responsive

- **Mobile** : Sidebar en overlay
- **Tablette** : Layout adapté
- **Desktop** : Sidebar fixe

---

## 🤝 Contribution

Les contributions sont les bienvenues ! Pour contribuer :

1. Fork le projet
2. Créez une branche (`git checkout -b feature/AmazingFeature`)
3. Commit vos changements (`git commit -m 'Add AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

---

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

---

## 🙏 Remerciements

- **Google Gemini** : Pour l'API d'IA puissante
- **Tailwind CSS** : Pour le framework CSS moderne
- **React** : Pour le framework UI
- **Vite** : Pour le build tool ultra-rapide

---

## 📞 Support

Pour toute question ou problème :
- Consultez la documentation dans les fichiers `.md`
- Ouvrez une issue sur GitHub
- Contactez l'équipe de développement

---

## 🎉 Résumé des Fonctionnalités

✅ **Interface moderne** avec thème dark/light  
✅ **Chat intelligent** avec historique  
✅ **Analyse multi-formats** (Excel, PDF, images, Google Sheets)  
✅ **Webhook personnalisé** avec reformatage automatique  
✅ **Authentification admin** pour protéger les paramètres  
✅ **Design épuré** avec glassmorphism et gradients  
✅ **Responsive** sur tous les appareils  
✅ **Sauvegarde automatique** des conversations  

**Identifiants de démo** :
- Login : `AdminDemo`
- Password : `4dm1nD3m0`

🚀 **Profitez de votre Assistant d'Analyse Gemini !**

