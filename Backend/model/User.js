const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Le nom est requis'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'L\'email est requis'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Veuillez entrer un email valide'],
  },
  password: {
    type: String,
    required: [true, 'Le mot de passe est requis'],
    minlength: [6, 'Le mot de passe doit contenir au moins 6 caractères'],
  },
  phone: {
    type: String,
    required: [true, 'Le numéro de téléphone est requis'],
    trim: true,
  },
  role: {
    type: String,
    enum: ['passenger', 'driver'],
    required: [true, 'Le rôle est requis'],
  },
  // Champs spécifiques au driver
  licenseNumber: {
    type: String,
    required: function() {
      return this.role === 'driver';
    },
    trim: true,
  },
  vehicleInfo: {
    make: {
      type: String,
      required: function() {
        return this.role === 'driver';
      },
    },
    model: {
      type: String,
      required: function() {
        return this.role === 'driver';
      },
    },
    year: {
      type: Number,
      required: function() {
        return this.role === 'driver';
      },
    },
    licensePlate: {
      type: String,
      required: function() {
        return this.role === 'driver';
      },
    },
  },
  isAvailable: {
    type: Boolean,
    default: function() {
      return this.role === 'driver' ? false : undefined;
    },
  },
  // Champs communs
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Hash password avant de sauvegarder
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    return next();
  }
  
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Méthode pour comparer les mots de passe
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Mettre à jour updatedAt avant chaque save
userSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('User', userSchema);

