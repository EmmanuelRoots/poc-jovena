# 📖 Guide d'Utilisation - UI Moderne

## 🚀 Démarrage Rapide

### 1. Configuration
Assurez-vous d'avoir un fichier `.env` avec votre clé API Gemini :
```env
VITE_API_KEY=votre_clé_api_gemini
```

### 2. Lancer l'application
```bash
npm install
npm run dev
```

L'application sera disponible sur `http://localhost:3000` (ou 3001 si le port est occupé).

## 🎨 Fonctionnalités de l'UI

### 🌓 Changer de Thème

#### Méthode 1 : Bouton Toggle dans le Header
1. Regardez en haut à droite du header
2. Vous verrez un bouton circulaire avec un gradient :
   - **Soleil** ☀️ en mode clair (orange/jaune)
   - **Lune** 🌙 en mode sombre (violet/rose)
3. Cliquez dessus pour basculer instantanément

#### Méthode 2 : Paramètres
1. Cliquez sur l'icône **engrenage** ⚙️ en haut à droite
2. Dans le modal qui s'ouvre, utilisez le toggle "Thème"
3. Cliquez sur "Sauvegarder"

### 💬 Gestion des Conversations

#### Créer une nouvelle conversation
1. Dans la sidebar (à gauche), cliquez sur **"✨ Nouveau Chat"**
2. Une nouvelle conversation vide est créée
3. Commencez à taper votre message

#### Naviguer entre les conversations
1. Cliquez sur n'importe quelle conversation dans la liste
2. La conversation active est mise en évidence avec :
   - Un fond coloré (cyan/bleu en dark, bleu/violet en light)
   - Une bordure lumineuse
   - Un effet d'ombre

#### Supprimer une conversation
1. Survolez une conversation dans la liste
2. Un bouton **poubelle** 🗑️ apparaît à droite
3. Cliquez dessus pour supprimer (confirmation non requise)

### ⚙️ Paramètres Avancés

#### Webhook
1. Ouvrez les paramètres (icône engrenage)
2. Entrez l'URL de votre webhook
3. Activez le toggle "Activer le Webhook"
4. Sauvegardez

Quand le webhook est actif, les requêtes seront envoyées à votre endpoint au lieu de Gemini.

## 🎯 Raccourcis et Astuces

### Navigation
- **Mobile** : Utilisez le menu hamburger ☰ pour ouvrir/fermer la sidebar
- **Desktop** : La sidebar est toujours visible

### Thème
- Le thème est **automatiquement sauvegardé** dans votre navigateur
- Il persiste même après fermeture/réouverture

### Animations
- Toutes les interactions ont des **animations fluides**
- Les boutons ont des effets **hover** et **scale**
- Les conversations apparaissent avec un **délai progressif**

## 🎨 Personnalisation des Couleurs

### Dark Theme
- **Fond** : Dégradé gris foncé (800-900)
- **Primaire** : Cyan → Bleu → Violet
- **Accents** : Cyan 400, Bleu 500, Violet 500

### Light Theme
- **Fond** : Blanc → Gris clair (50-100)
- **Primaire** : Bleu → Violet
- **Accents** : Bleu 500, Orange 400, Violet 600

## 🐛 Résolution de Problèmes

### Le thème ne change pas
1. Vérifiez la console du navigateur (F12)
2. Effacez le localStorage : `localStorage.clear()`
3. Rechargez la page

### Les animations sont saccadées
1. Vérifiez que votre navigateur supporte `backdrop-filter`
2. Désactivez les extensions qui peuvent interférer
3. Utilisez un navigateur moderne (Chrome, Firefox, Edge)

### La sidebar ne s'affiche pas sur mobile
1. Cliquez sur le menu hamburger ☰ en haut à gauche
2. Cliquez en dehors de la sidebar pour la fermer

## 📱 Responsive Design

### Mobile (< 768px)
- Sidebar en overlay (cachée par défaut)
- Menu hamburger visible
- Boutons plus petits
- Texte adaptatif

### Tablet (768px - 1024px)
- Layout intermédiaire
- Sidebar peut être fixe ou overlay selon l'espace

### Desktop (> 1024px)
- Sidebar toujours visible
- Pleine largeur disponible
- Tous les éléments visibles

## 🎬 Animations Disponibles

### Entrée
- `fadeIn` : Apparition en fondu (modal)
- `slideInLeft` : Glissement depuis la gauche (conversations)

### Interactions
- `hover:scale-105` : Agrandissement au survol
- `hover:scale-110` : Agrandissement plus prononcé
- `pulse` : Pulsation (ring du toggle)

### Transitions
- Toutes les transitions utilisent `duration-300` (0.3s)
- Les couleurs et fonds ont des transitions automatiques

## 💡 Conseils d'Utilisation

1. **Utilisez le thème sombre** pour réduire la fatigue oculaire la nuit
2. **Créez plusieurs conversations** pour organiser vos analyses
3. **Les conversations sont sauvegardées** automatiquement dans le navigateur
4. **Le webhook** permet d'utiliser votre propre backend IA

## 🔮 Fonctionnalités à Venir

- [ ] Mode système (détection auto du thème OS)
- [ ] Plus de thèmes prédéfinis
- [ ] Personnalisation des couleurs
- [ ] Export/Import des conversations
- [ ] Recherche dans l'historique
- [ ] Tags et catégories

