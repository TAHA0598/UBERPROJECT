# Backend Uber Project

## Installation

1. Installer les dépendances :
```bash
npm install
```

2. Créer un fichier `.env` à la racine du dossier Backend avec le contenu suivant :
```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/uberdb
```

3. Démarrer le serveur :
```bash
npm start
```

Ou en mode développement avec nodemon :
```bash
npm run dev
```

## Structure du projet

- `server.js` - Point d'entrée de l'application
- `config/db.js` - Configuration de la connexion MongoDB
- `model/User.js` - Modèle User (passenger/driver)
- `routes/auth.js` - Routes d'authentification (login, register)

## API Endpoints

### POST /api/auth/register
Inscription d'un nouvel utilisateur (passenger ou driver)

**Body pour Passenger:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "1234567890",
  "role": "passenger"
}
```

**Body pour Driver:**
```json
{
  "name": "Jane Driver",
  "email": "jane@example.com",
  "password": "password123",
  "phone": "1234567890",
  "role": "driver",
  "licenseNumber": "DL123456",
  "vehicleInfo": {
    "make": "Toyota",
    "model": "Camry",
    "year": 2020,
    "licensePlate": "ABC123"
  }
}
```

### POST /api/auth/login
Connexion d'un utilisateur

**Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

## Configuration MongoDB

Assurez-vous que MongoDB est installé et en cours d'exécution sur votre machine. Vous pouvez utiliser MongoDB Shell ou MongoDB Compass pour gérer votre base de données.

