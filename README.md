# ARYVOK TECH - Platforme IT & Solutions Numériques

Application Web officielle de la société **ARYVOK TECH** (Abidjan, Côte d'Ivoire), spécialisée en ingénierie logicielle, infrastructures cloud, cybersécurité, bases de données et formations IT.

---

## 🚀 Déploiement rapide sur Vercel

Cette application est optimisée pour être exécutée et déployée instantanément sur **Vercel** et **Git** sans aucune configuration complexe.

### Étape 1 : Importer le dépôt sur Git / GitHub
1. Initialisez Git si ce n'est pas déjà fait :
   ```bash
   git init
   git add .
   git commit -m "Initial commit - ARYVOK TECH"
   ```
2. Créez un nouveau dépôt sur GitHub / GitLab et poussez le code :
   ```bash
   git remote add origin <URL_DE_VOTRE_DEPOT_GIT>
   git branch -M main
   git push -u origin main
   ```

### Étape 2 : Déployer sur Vercel
1. Connectez-vous sur [Vercel.com](https://vercel.com).
2. Cliquez sur **"Add New Project"** et sélectionnez votre dépôt Git.
3. Vercel détecte automatiquement la configuration grâce à `vercel.json` et `package.json` :
   - **Framework Preset** : Vite
   - **Build Command** : `npm run build`
   - **Output Directory** : `dist`
4. *(Optionnel)* Dans les **Environment Variables** de Vercel, ajoutez :
   - `GEMINI_API_KEY` : Votre clé API Google Gemini pour l'assistant IA conversationnel.
5. Cliquez sur **Deploy**.

---

## 🛠️ Développement Local

```bash
# Installation des dépendances
npm install

# Démarrage du serveur de développement (Express + Vite)
npm run dev

# Compilation de production
npm run build

# Démarrage en mode production
npm start
```

---

## 📞 Contact ARYVOK TECH
- **Téléphone / WhatsApp** : +225 07 59 93 52 06
- **Email** : contact@aryvok.com
- **Localisation** : 123 Avenue, 75008 Abidjan, Côte d'Ivoire
