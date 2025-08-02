const mongoose = require('mongoose');

async function conectaBanco() {
    try {
        await mongoose.connect('mongodb+srv://kayque:741852@cluster0.ajnslu4.mongodb.net/deliverypro?retryWrites=true&w=majority&appName=Cluster0');
        console.log('🟢 Conectado ao MongoDB');
    } catch (err) {
        console.error('❌ Erro ao conectar no MongoDB:', err);
    }
}

module.exports = conectaBanco;
