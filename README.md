<div align="center">
  <img src="./src/assets/logo-AED-2024-Fond Transparent.png" alt="AED Logo" width="200"/>

  # Site Web AED

  **Action pour l'Environnement et le Développement**

  [![React](https://img.shields.io/badge/React-19.2.0-61DAFB?style=flat&logo=react)](https://reactjs.org/)
  [![Vite](https://img.shields.io/badge/Vite-7.3.1-646CFF?style=flat&logo=vite)](https://vitejs.dev/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.2.1-38B2AC?style=flat&logo=tailwind-css)](https://tailwindcss.com/)

  *Un site vitrine moderne pour l'Action pour l'Environnement et le Développement au Canada*
</div>

---

## 📋 Table des matières

- [À propos](#-à-propos)
- [Fonctionnalités](#-fonctionnalités)
- [Technologies](#-technologies)
- [Prérequis](#-prérequis)
- [Installation](#-installation)
- [Commandes disponibles](#-commandes-disponibles)
- [Structure du projet](#-structure-du-projet)
- [Déploiement](#-déploiement)
- [Contribution](#-contribution)
- [Licence](#-licence)

---

## 🌍 À propos

Le site web de l'**AED (Action pour l'Environnement et le Développement)** est une plateforme vitrine moderne qui présente les actions et projets de l'organisation pour la protection de l'environnement et le développement durable au Canada, particulièrement au Québec.

### Mission
AED est un organisme sans but lucratif créé en 2023 au Canada qui a pour mission de contribuer à la protection de l'environnement et la lutte contre les changements climatiques à travers les saines pratiques de vie. L'objectif principal est de contribuer à la préservation de l'environnement et favoriser le développement durable en partenariat avec les citoyens, municipalités, les autres organismes sans but lucratifs et les ministères.

---

## ✨ Fonctionnalités

- 🎨 **Design moderne** avec animations fluides
- 📱 **Entièrement responsive** (mobile, tablette, desktop)
- 🌐 **Navigation intuitive** avec indicateur de section active
- 💬 **Chatbot FAQ interactif** avec questions prédéfinies
- 🍪 **Bandeau de cookies** RGPD-compliant
- 📧 **Formulaire de contact** fonctionnel
- 🎯 **Section projets** avec statistiques
- 🌱 **Présentation des actions** de l'organisation
- ⚡ **Performance optimisée** avec Vite
- 🎭 **Thème personnalisé** avec couleurs vertes écologiques

---

## 🛠 Technologies

Ce projet utilise les technologies modernes suivantes:

| Technologie | Version | Description |
|------------|---------|-------------|
| **React** | 19.2.0 | Bibliothèque UI pour construire l'interface |
| **Vite** | 7.3.1 | Build tool ultra-rapide |
| **Tailwind CSS** | 4.2.1 | Framework CSS utility-first |
| **PostCSS** | 8.5.8 | Transformation CSS |
| **ESLint** | 9.39.1 | Linter JavaScript |

---

## 📦 Prérequis

Avant de commencer, assurez-vous d'avoir installé:

- **Node.js** (version 18.x ou supérieure) - [Télécharger](https://nodejs.org/)
- **npm** (version 9.x ou supérieure) ou **yarn**
- Un éditeur de code (VS Code recommandé)

### Vérifier les versions installées

```bash
node --version
npm --version
```

---

## 🚀 Installation

### 1. Cloner le repository

```bash
git clone https://github.com/votre-username/aed-website.git
cd aed-website
```

### 2. Installer les dépendances

```bash
npm install
```

ou avec yarn:

```bash
yarn install
```

### 3. Lancer le serveur de développement

```bash
npm run dev
```

Le site sera accessible sur: **http://localhost:5173/**

---

## 📜 Commandes disponibles

| Commande | Description |
|----------|-------------|
| `npm run dev` | Démarre le serveur de développement avec hot-reload |
| `npm run build` | Compile le projet pour la production dans `/dist` |
| `npm run preview` | Prévisualise le build de production localement |
| `npm run lint` | Vérifie le code avec ESLint |

### Exemples d'utilisation

```bash
# Développement
npm run dev

# Build de production
npm run build

# Prévisualiser le build
npm run preview

# Linter le code
npm run lint
```

---

## 📁 Structure du projet

```
aed-website/
├── public/                      # Fichiers statiques
│   ├── logo-AED-2024-Fond Transparent.png
│   └── vite.svg
├── src/
│   ├── assets/                  # Images et ressources
│   │   ├── logo-AED-2024-Fond Transparent.png
│   │   └── flyers.png
│   ├── components/              # Composants React
│   │   ├── About.jsx           # Section À propos
│   │   ├── ChatBot.jsx         # Chatbot FAQ interactif
│   │   ├── Contact.jsx         # Formulaire de contact
│   │   ├── CookieBanner.jsx    # Bandeau cookies RGPD
│   │   ├── Footer.jsx          # Pied de page
│   │   ├── Header.jsx          # En-tête avec navigation
│   │   ├── Hero.jsx            # Section d'accueil
│   │   ├── Projects.jsx        # Section projets
│   │   └── Services.jsx        # Section actions/services
│   ├── contexts/                # Contextes React
│   │   └── ThemeContext.jsx    # Gestion du thème
│   ├── App.jsx                  # Composant principal
│   ├── index.css                # Styles globaux + Tailwind
│   └── main.jsx                 # Point d'entrée
├── .gitignore
├── eslint.config.js             # Configuration ESLint
├── index.html                   # Template HTML
├── package.json                 # Dépendances et scripts
├── postcss.config.js            # Configuration PostCSS
├── tailwind.config.js           # Configuration Tailwind
├── vite.config.js               # Configuration Vite
└── README.md                    # Ce fichier
```

---

## 🎨 Personnalisation

### Couleurs du thème

Les couleurs principales sont définies dans `tailwind.config.js`:

```javascript
colors: {
  primary: {
    50: '#f0f7ed',
    100: '#dcecd4',
    // ... autres nuances
    900: '#0d1805',
  },
}
```

### Modifier le contenu

- **Textes**: Modifiez directement les composants dans `src/components/`
- **Images**: Remplacez les fichiers dans `src/assets/`
- **Logo**: Remplacez `logo-AED-2024-Fond Transparent.png`

---

## 🌐 Déploiement

### Build de production

```bash
npm run build
```

Le site compilé sera dans le dossier `/dist/`.

### Déployer sur Vercel

```bash
# Installer Vercel CLI
npm i -g vercel

# Déployer
vercel
```

### Déployer sur Netlify

1. Connectez votre repository GitHub à Netlify
2. Configurez les paramètres:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`

### Déployer sur GitHub Pages

```bash
# Installer gh-pages
npm install --save-dev gh-pages

# Ajouter dans package.json
"homepage": "https://votre-username.github.io/aed-website",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}

# Déployer
npm run deploy
```

---

## 🤝 Contribution

Les contributions sont les bienvenues! Pour contribuer:

1. **Fork** le projet
2. Créez votre branche (`git checkout -b feature/AmazingFeature`)
3. Committez vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une **Pull Request**

### Guidelines

- Suivez le style de code existant
- Testez vos modifications localement
- Mettez à jour la documentation si nécessaire
- Utilisez des messages de commit descriptifs

---

## 📝 Licence

Ce projet est sous licence **MIT**. Voir le fichier `LICENSE` pour plus de détails.

---

## 📞 Contact

**AED - Action pour l'Environnement et le Développement**

- 🌐 Site web: [https://actionenvidev.com](https://actionenvidev.com)
- 📧 Email: info@actionenvidev.com
- 📍 Adresse: 152 rue Vallières, Val-d'Or (QC) J9P4L3, Canada
- 📱 Téléphone: +1 581 305 4090
- 📬 Webmail: [https://webmail.actionenvidev.com](https://webmail.actionenvidev.com)

---

## 🙏 Remerciements

- L'équipe AED pour leur engagement environnemental
- La communauté React et Vite pour leurs outils exceptionnels
- Tous les contributeurs du projet

---

<div align="center">

  **Fait avec ❤️ pour un avenir durable**

  ⭐ N'oubliez pas de donner une étoile si ce projet vous aide!

</div>
