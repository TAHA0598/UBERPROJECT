const express = require('express');
const router = express.Router();
const User = require('../model/User');

// Route d'inscription (Register)
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, phone, role, licenseNumber, vehicleInfo } = req.body;

    // Validation des champs requis
    if (!name || !email || !password || !phone || !role) {
      return res.status(400).json({
        success: false,
        message: 'Veuillez remplir tous les champs obligatoires',
      });
    }

    // Validation du rôle
    if (!['passenger', 'driver'].includes(role)) {
      return res.status(400).json({
        success: false,
        message: 'Le rôle doit être "passenger" ou "driver"',
      });
    }

    // Validation des champs spécifiques au driver
    if (role === 'driver') {
      if (!licenseNumber || !vehicleInfo) {
        return res.status(400).json({
          success: false,
          message: 'Les informations de conducteur sont requises (licenseNumber, vehicleInfo)',
        });
      }

      if (!vehicleInfo.make || !vehicleInfo.model || !vehicleInfo.year || !vehicleInfo.licensePlate) {
        return res.status(400).json({
          success: false,
          message: 'Toutes les informations du véhicule sont requises (make, model, year, licensePlate)',
        });
      }
    }

    // Vérifier si l'utilisateur existe déjà
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Cet email est déjà utilisé',
      });
    }

    // Créer l'utilisateur
    const userData = {
      name,
      email,
      password,
      phone,
      role,
    };

    // Ajouter les champs spécifiques au driver
    if (role === 'driver') {
      userData.licenseNumber = licenseNumber;
      userData.vehicleInfo = vehicleInfo;
      userData.isAvailable = false;
    }

    const user = new User(userData);
    await user.save();

    // Retourner la réponse (sans le mot de passe)
    const userResponse = user.toObject();
    delete userResponse.password;

    res.status(201).json({
      success: true,
      message: 'Inscription réussie',
      data: {
        user: userResponse,
      },
    });
  } catch (error) {
    console.error('Erreur lors de l\'inscription:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur lors de l\'inscription',
      error: error.message,
    });
  }
});

// Route de connexion (Login)
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation des champs
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Veuillez fournir un email et un mot de passe',
      });
    }

    // Trouver l'utilisateur
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Email ou mot de passe incorrect',
      });
    }

    // Vérifier le mot de passe
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Email ou mot de passe incorrect',
      });
    }

    // Retourner la réponse (sans le mot de passe)
    const userResponse = user.toObject();
    delete userResponse.password;

    res.status(200).json({
      success: true,
      message: 'Connexion réussie',
      data: {
        user: userResponse,
      },
    });
  } catch (error) {
    console.error('Erreur lors de la connexion:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur lors de la connexion',
      error: error.message,
    });
  }
});

module.exports = router;

