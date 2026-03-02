# CV_GEN 📄

Générateur de CV gratuit avec export PDF — fait en React, hébergé sur GitHub Pages.

## 🚀 Déploiement en 5 étapes

### 1. Prérequis
- Node.js 16+ installé
- Un compte GitHub

### 2. Cloner / initialiser le projet
```bash
# Copie les fichiers dans un dossier
cd cv-gen
npm install
```

### 3. Configurer ton URL GitHub Pages
Dans `package.json`, remplace cette ligne :
```json
"homepage": "https://TON_USERNAME.github.io/cv-gen"
```
Par ton vrai username GitHub, ex :
```json
"homepage": "https://jdupont.github.io/cv-gen"
```

### 4. Pousser sur GitHub
```bash
git init
git add .
git commit -m "init cv-gen"
git branch -M main
git remote add origin https://github.com/TON_USERNAME/cv-gen.git
git push -u origin main
```

### 5. Déployer
```bash
npm run deploy
```
Cette commande build le projet et pousse le résultat sur la branche `gh-pages` automatiquement.

Ton site est en ligne à : `https://TON_USERNAME.github.io/cv-gen` 🎉

---

## 🔄 Mettre à jour le site
```bash
# Fais tes modifications, puis :
npm run deploy
```

## 💻 Développement local
```bash
npm start
# Ouvre http://localhost:3000
```

## 🗂 Structure du projet
```
cv-gen/
├── public/
│   └── index.html          # HTML de base
├── src/
│   ├── index.js            # Point d'entrée React
│   ├── App.js              # Pages Home + Editor
│   ├── Templates.js        # 3 templates CV (Minimal, Bold, Éditorial)
│   └── pdf.js              # Générateur HTML pour export PDF
├── package.json
└── README.md
```

## ✨ Fonctionnalités
- ✅ 3 templates professionnels
- ✅ Prévisualisation live
- ✅ Export PDF via impression navigateur
- ✅ Sauvegarde automatique (localStorage)
- ✅ 100% gratuit, aucun backend

## 📈 Idées pour aller plus loin
- Ajouter Stripe/Lemon Squeezy pour des templates premium
- Ajouter un 4e template
- Permettre l'upload d'une photo
- Ajouter plusieurs langues (FR/EN)
