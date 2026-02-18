const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const connection = await mongoose.connect(process.env.DATABASE.replace('<PASSWORD>',
            process.env.DATABASE_PASSWORD
        ));
        console.log(`MongoDB Connecté: ${connection.connection.host}`);
    } catch (error) {
        console.error(`Erreur de connexion à MongoDB: ${error.message}`);
        process.exit(1);  // Arrêter le processus en cas d'erreur de connexion
    }
}
module.exports = connectDB;