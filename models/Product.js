const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Por favor, adicione um nome para o produto'],
    trim: true,
    maxlength: [100, 'Nome do produto não pode ter mais que 100 caracteres']
  },
  description: {
    type: String,
    required: [true, 'Por favor, adicione uma descrição'],
    maxlength: [500, 'Descrição não pode ter mais que 500 caracteres']
  },
  price: {
    type: Number,
    required: [true, 'Por favor, adicione um preço'],
    min: [0, 'Preço não pode ser negativo']
  },
  category: {
    type: String,
    required: [true, 'Por favor, adicione uma categoria'],
    enum: [
      'Eletrônicos',
      'Roupas',
      'Casa',
      'Esportes',
      'Livros',
      'Beleza',
      'Outros'
    ]
  },
  brand: {
    type: String,
    required: [true, 'Por favor, adicione uma marca']
  },
  stock: {
    type: Number,
    required: [true, 'Por favor, adicione o estoque'],
    min: [0, 'Estoque não pode ser negativo'],
    default: 0
  },
  images: [{
    url: String,
    alt: String
  }],
  features: [String],
  specifications: {
    type: Map,
    of: String
  },
  ratings: {
    average: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    count: {
      type: Number,
      default: 0
    }
  },
  reviews: [{
    user: {
      type: mongoose.Schema.ObjectId,
      ref: 'User'
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5
    },
    comment: String,
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Index para busca
productSchema.index({ name: 'text', description: 'text' });

module.exports = mongoose.model('Product', productSchema);