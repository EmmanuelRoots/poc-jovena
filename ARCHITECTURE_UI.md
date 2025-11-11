# 🏗️ Architecture de l'UI

## 📁 Structure des Fichiers

```
AssistantAnalyse/
├── components/
│   ├── ThemeToggle.tsx          ⭐ NOUVEAU - Toggle dark/light
│   ├── AdminSettingsModal.tsx   ✨ AMÉLIORÉ - Design moderne
│   ├── HistorySidebar.tsx       ✨ AMÉLIORÉ - Support thème
│   ├── ChatInterface.tsx
│   ├── DataSourceInput.tsx
│   ├── GoogleSheetHelpModal.tsx
│   └── PostgresModal.tsx
├── services/
│   └── geminiService.ts         ✅ CORRIGÉ - Vite env vars
├── App.tsx                      ✨ AMÉLIORÉ - Header redesigné
├── index.css                    ✨ AMÉLIORÉ - Animations custom
├── vite-env.d.ts               ⭐ NOUVEAU - Types TypeScript
├── .env.example                ⭐ NOUVEAU - Template config
└── types.ts
```

## 🧩 Composants

### 1. ThemeToggle.tsx (Nouveau)

**Responsabilité** : Bouton de toggle entre thème clair et sombre

**Props** :
```typescript
interface ThemeToggleProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  className?: string;
}
```

**Caractéristiques** :
- Icônes SVG animées (soleil/lune)
- Gradients dynamiques selon le thème
- Ring pulsant pour effet visuel
- Transitions fluides (500ms)
- Accessible (aria-label, title)

**Animations** :
- Rotation et scale des icônes
- Changement de gradient
- Pulse du ring

---

### 2. AdminSettingsModal.tsx (Amélioré)

**Responsabilité** : Modal de configuration (webhook, thème)

**Props** :
```typescript
interface AdminSettingsModalProps {
  onClose: () => void;
  webhookUrl: string;
  setWebhookUrl: (url: string) => void;
  isWebhookActive: boolean;
  setIsWebhookActive: (active: boolean) => void;
  theme: "light" | "dark";
  toggleTheme: () => void;
}
```

**Améliorations** :
- Design moderne avec gradients
- Backdrop blur
- Bouton de fermeture
- Toggles élégants avec gradients
- Icônes emoji pour meilleure UX
- Responsive

**Structure** :
```
Modal
├── Header (titre + bouton fermer)
├── Webhook URL Input
├── Webhook Toggle
├── Theme Toggle
└── Action Buttons (Annuler, Sauvegarder)
```

---

### 3. HistorySidebar.tsx (Amélioré)

**Responsabilité** : Liste des conversations avec navigation

**Props** :
```typescript
interface HistorySidebarProps {
  conversations: ConversationSummary[];
  activeChatId: string | null;
  onNewChat: () => void;
  onSelectChat: (id: string) => void;
  onDeleteChat: (id: string) => void;
  theme?: 'light' | 'dark';
}
```

**Améliorations** :
- Support du thème (dark/light)
- Gradients de fond
- Animations d'entrée progressives
- Empty state élégant
- Meilleure mise en évidence de la conversation active
- Bouton de suppression au hover

**Structure** :
```
Sidebar
├── Nouveau Chat Button
└── Conversations List
    ├── Empty State (si vide)
    └── Conversation Items
        ├── Icône
        ├── Titre
        └── Bouton Supprimer (hover)
```

---

### 4. App.tsx (Amélioré)

**Responsabilité** : Composant principal, orchestration

**Améliorations du Header** :
- Glassmorphism (backdrop-blur)
- Gradients dynamiques
- Layout responsive
- Intégration ThemeToggle
- Meilleure structure (Left/Center/Right)

**Structure** :
```
App
├── Sidebar (HistorySidebar)
├── Backdrop (mobile)
└── Main Content
    ├── Header
    │   ├── Menu Button (mobile)
    │   ├── Title + Subtitle
    │   └── Actions (ThemeToggle, Settings)
    └── ChatInterface
```

---

## 🎨 Système de Design

### Couleurs

#### Dark Theme
```css
/* Fond */
bg-gray-800, bg-gray-900

/* Primaire */
from-cyan-400 to-blue-500 to-purple-500

/* Accents */
text-cyan-400, text-blue-500, text-purple-500

/* Hover */
hover:bg-gray-700/50
```

#### Light Theme
```css
/* Fond */
bg-white, bg-gray-50, bg-gray-100

/* Primaire */
from-blue-500 to-purple-600

/* Accents */
text-blue-600, text-purple-600

/* Hover */
hover:bg-blue-100/50
```

### Espacements
```css
/* Padding */
p-2, p-3, p-4, p-6, p-8

/* Margin */
mb-2, mb-4, mb-6, mt-1

/* Gap */
gap-2, gap-3, space-y-2
```

### Bordures
```css
/* Radius */
rounded-xl (12px)
rounded-2xl (16px)
rounded-3xl (24px)
rounded-full (9999px)

/* Width */
border, border-2
```

### Ombres
```css
/* Standard */
shadow-lg, shadow-xl, shadow-2xl

/* Colorées */
shadow-cyan-500/10
shadow-blue-500/10
shadow-purple-500/10
```

---

## 🎬 Animations

### Définies dans index.css

```css
@keyframes fadeIn {
  /* Apparition en fondu */
}

@keyframes slideInFromLeft {
  /* Glissement depuis la gauche */
}

@keyframes slideInFromRight {
  /* Glissement depuis la droite */
}

@keyframes pulse {
  /* Pulsation */
}

@keyframes shimmer {
  /* Effet de brillance */
}
```

### Classes Utilitaires

```css
.animate-fadeIn
.animate-slideInLeft
.animate-slideInRight
.glass-effect
.gradient-text
```

---

## 🔄 Flux de Données

### Gestion du Thème

```
App.tsx (state)
  ├── localStorage (persistence)
  ├── ThemeToggle (toggle)
  ├── AdminSettingsModal (toggle)
  ├── HistorySidebar (display)
  └── ChatInterface (display)
```

### Gestion des Conversations

```
App.tsx (state)
  ├── localStorage (persistence)
  ├── HistorySidebar
  │   ├── onNewChat()
  │   ├── onSelectChat()
  │   └── onDeleteChat()
  └── ChatInterface
      └── onSendMessage()
```

---

## 📱 Responsive Breakpoints

```css
/* Mobile */
< 768px (lg:hidden)

/* Tablet */
768px - 1024px

/* Desktop */
> 1024px (lg:)
```

### Adaptations

**Mobile** :
- Sidebar en overlay
- Menu hamburger visible
- Boutons plus petits (w-12 h-12)
- Texte réduit (text-xl)

**Desktop** :
- Sidebar fixe
- Menu hamburger caché
- Boutons normaux (w-14 h-14)
- Texte complet (text-3xl)

---

## 🚀 Performance

### Optimisations

1. **CSS Transitions** : Utilisation de `transform` et `opacity` (GPU-accelerated)
2. **Backdrop-filter** : Effets de flou performants
3. **Lazy Loading** : Composants chargés à la demande
4. **Memoization** : React.memo pour éviter re-renders inutiles

### Métriques Cibles

- **FCP** (First Contentful Paint) : < 1.5s
- **LCP** (Largest Contentful Paint) : < 2.5s
- **CLS** (Cumulative Layout Shift) : < 0.1
- **FID** (First Input Delay) : < 100ms

---

## 🔧 Configuration

### Tailwind CSS

Les classes sont générées à la demande par Tailwind.
Configuration dans `tailwind.config.js`.

### Vite

Variables d'environnement préfixées par `VITE_`.
Accès via `import.meta.env.VITE_*`.

### TypeScript

Types définis dans :
- `types.ts` : Types métier
- `vite-env.d.ts` : Types environnement
- Composants : Props interfaces

---

## 📚 Ressources

- [Tailwind CSS](https://tailwindcss.com/)
- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [TypeScript](https://www.typescriptlang.org/)

