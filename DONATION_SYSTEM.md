# Système de Donation avec Freemopay

Ce document décrit le système de donation intégré dans l'application AED avec l'API Freemopay.

## Architecture

Le système est composé de :

### Backend (Node.js + Express)
- **Base de données** : SQLite (`backend/donations.db`)
- **Service Freemopay** : Gestion des appels API (`backend/services/freemopay.js`)
- **Routes** :
  - `/api/auth` - Authentification admin
  - `/api/donations` - Gestion des donations
  - `/api/admin` - Dashboard admin et retraits

### Frontend (React)
- **Page Donation** : Formulaire pour les donateurs
- **Page Admin Login** : `/admin`
- **Dashboard Admin** : `/admin/dashboard`

## Configuration

### 1. Variables d'environnement

Créez un fichier `.env` à la racine du projet :

```bash
# Backend Configuration
PORT=3001
NODE_ENV=development
BACKEND_URL=http://localhost:3001

# JWT Secret
JWT_SECRET=your-secret-key-change-in-production-use-long-random-string

# Freemopay API Configuration
FREEMOPAY_BASE_URL=https://api-v2.freemopay.com
FREEMOPAY_APP_KEY=8381e965-51e0-42bd-b260-a78d9affa316
FREEMOPAY_SECRET_KEY=hBbdnuQc3wlIch8HkuPb

# Frontend Configuration
VITE_API_URL=http://localhost:3001
```

### 2. Installation

```bash
# Installer les dépendances
npm install
```

## Utilisation

### Démarrage en développement

#### Option 1 : Tout en même temps
```bash
npm run dev:full
```

#### Option 2 : Séparément
```bash
# Terminal 1 - Frontend
npm run dev

# Terminal 2 - Backend
npm run server
```

### Accès aux interfaces

- **Site principal** : http://localhost:5173
- **Section Donation** : http://localhost:5173#donation
- **Admin Login** : http://localhost:5173/admin
- **Admin Dashboard** : http://localhost:5173/admin/dashboard
- **API Backend** : http://localhost:3001

### Identifiants Admin par défaut

- **Username** : `admin`
- **Password** : `admin123`

⚠️ **IMPORTANT** : Changez ces identifiants en production !

## Fonctionnalités

### Pour les Donateurs

1. Accédez à la section "Donation" sur le site
2. Choisissez un montant (montants prédéfinis ou montant personnalisé)
3. Entrez votre numéro de téléphone (Mobile Money / Orange Money)
4. Remplissez les informations optionnelles (nom, email, message)
5. Cliquez sur "Faire un don"
6. Confirmez le paiement sur votre téléphone

### Pour les Administrateurs

1. Connectez-vous sur `/admin`
2. Visualisez les statistiques :
   - Total des donations
   - Montant reçu (transactions SUCCESS)
   - Total retiré
   - Solde disponible
3. Consultez la liste des donations et retraits
4. Effectuez des retraits vers un numéro Mobile Money

## API Endpoints

### Authentification

#### POST `/api/auth/login`
Connexion admin
```json
{
  "username": "admin",
  "password": "admin123"
}
```

### Donations

#### POST `/api/donations/init`
Initialiser une donation
```json
{
  "donorPhone": "237695509408",
  "donorName": "Jean Dupont",
  "donorEmail": "jean@example.com",
  "amount": 5000,
  "description": "Soutien à votre mission"
}
```

#### GET `/api/donations/status/:reference`
Obtenir le statut d'une donation

#### POST `/api/donations/callback`
Webhook Freemopay (appelé automatiquement)

### Admin (authentification requise)

#### GET `/api/admin/stats`
Obtenir les statistiques

#### GET `/api/admin/donations`
Liste des donations

#### GET `/api/admin/withdrawals`
Liste des retraits

#### POST `/api/admin/withdrawals`
Initier un retrait
```json
{
  "receiverPhone": "237695509408",
  "amount": 10000
}
```

## Base de données

### Table `donations`
```sql
- id (INTEGER PRIMARY KEY)
- reference (TEXT UNIQUE) - Référence Freemopay
- external_id (TEXT UNIQUE) - ID interne
- donor_phone (TEXT) - Téléphone du donateur
- donor_name (TEXT) - Nom du donateur
- donor_email (TEXT) - Email du donateur
- amount (REAL) - Montant
- status (TEXT) - PENDING, SUCCESS, FAILED
- message (TEXT) - Message de statut
- reason (TEXT) - Raison en cas d'échec
- created_at (DATETIME)
- updated_at (DATETIME)
```

### Table `withdrawals`
```sql
- id (INTEGER PRIMARY KEY)
- reference (TEXT UNIQUE) - Référence Freemopay
- external_id (TEXT UNIQUE) - ID interne
- receiver_phone (TEXT) - Téléphone du bénéficiaire
- amount (REAL) - Montant
- status (TEXT) - PENDING, SUCCESS, FAILED
- message (TEXT) - Message de statut
- reason (TEXT) - Raison en cas d'échec
- created_at (DATETIME)
- updated_at (DATETIME)
```

## Workflow des Transactions

### Donation
1. L'utilisateur soumet le formulaire
2. Le backend appelle `POST /api/v2/payment` de Freemopay
3. La donation est sauvegardée avec status `PENDING`
4. Freemopay envoie une demande de paiement au téléphone du donateur
5. Le donateur confirme sur son téléphone
6. Freemopay appelle le webhook `/api/donations/callback`
7. Le status est mis à jour (`SUCCESS` ou `FAILED`)

### Retrait
1. L'admin soumet une demande de retrait
2. Le backend vérifie le solde disponible
3. Le backend appelle `POST /api/v2/payment/direct-withdraw` de Freemopay
4. Le retrait est sauvegardé avec status `PENDING`
5. Freemopay traite le retrait
6. Freemopay appelle le webhook `/api/admin/withdrawals/callback`
7. Le status est mis à jour (`SUCCESS` ou `FAILED`)

## Sécurité

### En développement
- Le fichier `.env` contient les vraies clés API
- Les identifiants admin par défaut sont simples

### En production
⚠️ **IMPORTANT** :
1. Changez `JWT_SECRET` dans `.env`
2. Créez un nouvel utilisateur admin avec un mot de passe fort
3. Utilisez HTTPS pour toutes les communications
4. Configurez un vrai webhook URL (pas localhost)
5. Activez la validation CORS stricte
6. Limitez les tentatives de connexion
7. Ajoutez des logs d'audit

## Déploiement

### Configuration webhook
Pour recevoir les callbacks Freemopay en production :
1. Déployez votre backend sur un serveur accessible publiquement
2. Configurez `BACKEND_URL` avec votre domaine (ex: `https://api.votresite.com`)
3. Les webhooks seront appelés à :
   - `https://api.votresite.com/api/donations/callback`
   - `https://api.votresite.com/api/admin/withdrawals/callback`

### Build Frontend
```bash
npm run build
```

### Démarrage Backend
```bash
NODE_ENV=production npm run server
```

## Support

Pour toute question ou problème :
- Documentation Freemopay : Voir `Freemopay api v2.postman_collection.json`
- API Freemopay : https://api-v2.freemopay.com

## License

Propriétaire - AED
