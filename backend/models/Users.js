const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserRegister = new mongoose.Schema({
    name : { type: String, required: true },
    email : { type: String, required: true, unique: true },
    password : { type: String, required: true },
    role : { type: String, enum: ['admin', 'student'], default: 'student' }
});

// Middleware pour hasher le mot de passe avant de sauvegarder l'utilisateur
UserRegister.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    this.password = await bcrypt.hash(this.password, 12);
next();
});

module.exports = mongoose.model('UserRegister', UserRegister);