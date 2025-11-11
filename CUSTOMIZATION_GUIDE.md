# 🎨 Guide de Personnalisation

## 🌈 Changer les Couleurs

### 1. Modifier les Gradients du Thème

#### Dark Theme - Header
**Fichier** : `App.tsx` (ligne ~285)

```tsx
// Actuel
'bg-gradient-to-r from-gray-800/50 via-gray-900/50 to-gray-800/50'

// Exemple : Violet/Rose
'bg-gradient-to-r from-purple-800/50 via-pink-900/50 to-purple-800/50'

// Exemple : Vert/Bleu
'bg-gradient-to-r from-teal-800/50 via-cyan-900/50 to-teal-800/50'
```

#### Light Theme - Header
```tsx
// Actuel
'bg-gradient-to-r from-white/80 via-blue-50/80 to-white/80'

// Exemple : Rose
'bg-gradient-to-r from-white/80 via-pink-50/80 to-white/80'

// Exemple : Vert
'bg-gradient-to-r from-white/80 via-green-50/80 to-white/80'
```

### 2. Modifier le Gradient du Titre

**Fichier** : `App.tsx` (ligne ~307)

```tsx
// Dark Theme - Actuel
'bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500'

// Exemples alternatifs
'bg-gradient-to-r from-green-400 via-teal-500 to-cyan-500'  // Vert
'bg-gradient-to-r from-pink-400 via-purple-500 to-indigo-500'  // Rose
'bg-gradient-to-r from-orange-400 via-red-500 to-pink-500'  // Chaud
```

### 3. Modifier les Couleurs du ThemeToggle

**Fichier** : `components/ThemeToggle.tsx` (ligne ~13)

```tsx
// Dark Theme - Actuel
'bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600'

// Exemples
'bg-gradient-to-br from-blue-600 via-cyan-600 to-teal-600'  // Bleu/Cyan
'bg-gradient-to-br from-red-600 via-orange-600 to-yellow-600'  // Chaud
'bg-gradient-to-br from-green-600 via-emerald-600 to-teal-600'  // Vert
```

```tsx
// Light Theme - Actuel
'bg-gradient-to-br from-amber-400 via-orange-400 to-yellow-400'

// Exemples
'bg-gradient-to-br from-blue-400 via-cyan-400 to-sky-400'  // Bleu ciel
'bg-gradient-to-br from-pink-400 via-rose-400 to-red-400'  // Rose
```

---

## 🎭 Créer un Nouveau Thème

### Étape 1 : Ajouter le Type

**Fichier** : `App.tsx` (ligne ~31)

```tsx
// Actuel
const [theme, setTheme] = useState<'light' | 'dark'>(() => {

// Nouveau
const [theme, setTheme] = useState<'light' | 'dark' | 'ocean'>(() => {
```

### Étape 2 : Définir les Couleurs

**Fichier** : `App.tsx` - Créer une fonction helper

```tsx
const getThemeColors = (theme: 'light' | 'dark' | 'ocean') => {
  switch(theme) {
    case 'dark':
      return {
        bg: 'bg-gray-900',
        headerBg: 'from-gray-800/50 via-gray-900/50 to-gray-800/50',
        titleGradient: 'from-cyan-400 via-blue-500 to-purple-500',
        text: 'text-white'
      };
    case 'light':
      return {
        bg: 'bg-gray-100',
        headerBg: 'from-white/80 via-blue-50/80 to-white/80',
        titleGradient: 'from-blue-600 via-cyan-500 to-purple-600',
        text: 'text-gray-900'
      };
    case 'ocean':
      return {
        bg: 'bg-blue-900',
        headerBg: 'from-blue-800/50 via-cyan-900/50 to-blue-800/50',
        titleGradient: 'from-cyan-300 via-teal-400 to-blue-400',
        text: 'text-cyan-50'
      };
  }
};
```

### Étape 3 : Utiliser les Couleurs

```tsx
const colors = getThemeColors(theme);

<div className={`relative h-screen ${colors.bg} ${colors.text} flex overflow-hidden`}>
```

### Étape 4 : Ajouter un Sélecteur de Thème

**Fichier** : `components/AdminSettingsModal.tsx`

```tsx
<div className="mb-6">
  <label className="block text-sm font-bold mb-2">Thème</label>
  <select 
    value={theme}
    onChange={(e) => setTheme(e.target.value as 'light' | 'dark' | 'ocean')}
    className="w-full py-2 px-4 rounded-xl"
  >
    <option value="light">☀️ Clair</option>
    <option value="dark">🌙 Sombre</option>
    <option value="ocean">🌊 Océan</option>
  </select>
</div>
```

---

## 🎬 Personnaliser les Animations

### 1. Modifier la Durée

**Fichier** : `index.css` (ligne ~125)

```css
/* Actuel */
--transition-speed: 0.3s;

/* Plus rapide */
--transition-speed: 0.15s;

/* Plus lent */
--transition-speed: 0.5s;
```

### 2. Ajouter une Nouvelle Animation

**Fichier** : `index.css`

```css
@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.animate-bounce-custom {
  animation: bounce 1s ease-in-out infinite;
}
```

**Utilisation** :
```tsx
<button className="animate-bounce-custom">
  Cliquez-moi !
</button>
```

### 3. Modifier l'Animation d'Entrée

**Fichier** : `components/HistorySidebar.tsx` (ligne ~63)

```tsx
// Actuel
className="... animate-slideInLeft"

// Alternatives
className="... animate-fadeIn"
className="... animate-slideInRight"
```

---

## 🔤 Personnaliser les Polices

### 1. Ajouter une Police Google Fonts

**Fichier** : `index.html`

```html
<head>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
</head>
```

**Fichier** : `index.css`

```css
body {
  font-family: 'Inter', sans-serif;
}
```

### 2. Modifier la Police du Titre

**Fichier** : `App.tsx`

```tsx
<h1 className="... font-extrabold" style={{ fontFamily: 'Inter, sans-serif' }}>
  Assistant d'Analyse de Données
</h1>
```

---

## 📐 Personnaliser les Espacements

### 1. Modifier le Padding du Header

**Fichier** : `App.tsx` (ligne ~283)

```tsx
// Actuel
className="... p-4 ..."

// Plus compact
className="... p-2 ..."

// Plus spacieux
className="... p-6 ..."
```

### 2. Modifier l'Espacement des Conversations

**Fichier** : `components/HistorySidebar.tsx` (ligne ~44)

```tsx
// Actuel
<div className="... space-y-2">

// Plus compact
<div className="... space-y-1">

// Plus spacieux
<div className="... space-y-4">
```

---

## 🎯 Personnaliser les Effets Hover

### 1. Modifier l'Échelle au Hover

**Fichier** : `components/ThemeToggle.tsx` (ligne ~12)

```tsx
// Actuel
hover:scale-110

// Plus subtil
hover:scale-105

// Plus prononcé
hover:scale-125
```

### 2. Ajouter un Effet de Rotation

```tsx
<button className="... transition-all hover:rotate-12">
  ⚙️
</button>
```

### 3. Ajouter un Effet de Brillance

**Fichier** : `index.css`

```css
.shine-effect {
  position: relative;
  overflow: hidden;
}

.shine-effect::after {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
  transition: left 0.5s;
}

.shine-effect:hover::after {
  left: 100%;
}
```

---

## 🌟 Exemples de Thèmes Prédéfinis

### Thème "Sunset" (Coucher de Soleil)

```tsx
// Couleurs
bg: 'bg-gradient-to-b from-orange-900 via-red-900 to-purple-900'
header: 'from-orange-800/50 via-red-900/50 to-purple-800/50'
title: 'from-yellow-300 via-orange-400 to-pink-500'
accent: 'text-orange-400'
```

### Thème "Forest" (Forêt)

```tsx
// Couleurs
bg: 'bg-gradient-to-b from-green-900 via-emerald-900 to-teal-900'
header: 'from-green-800/50 via-emerald-900/50 to-teal-800/50'
title: 'from-lime-300 via-green-400 to-emerald-500'
accent: 'text-green-400'
```

### Thème "Midnight" (Minuit)

```tsx
// Couleurs
bg: 'bg-gradient-to-b from-indigo-950 via-blue-950 to-slate-950'
header: 'from-indigo-900/50 via-blue-950/50 to-slate-900/50'
title: 'from-blue-300 via-indigo-400 to-purple-500'
accent: 'text-indigo-400'
```

---

## 🔧 Outils Utiles

### Générateurs de Gradients
- [Hypercolor](https://hypercolor.dev/)
- [CSS Gradient](https://cssgradient.io/)
- [Coolors](https://coolors.co/)

### Palettes de Couleurs
- [Tailwind Colors](https://tailwindcss.com/docs/customizing-colors)
- [Color Hunt](https://colorhunt.co/)
- [Adobe Color](https://color.adobe.com/)

### Animations
- [Animista](https://animista.net/)
- [Animate.css](https://animate.style/)

---

## 💡 Conseils

1. **Cohérence** : Utilisez une palette limitée (3-5 couleurs principales)
2. **Contraste** : Assurez un bon contraste pour l'accessibilité (WCAG AA)
3. **Performance** : Limitez les animations complexes
4. **Test** : Testez sur différents écrans et navigateurs
5. **Feedback** : Ajoutez des retours visuels pour toutes les interactions

