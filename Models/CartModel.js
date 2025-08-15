const mongoose=require("mongoose")
const cartSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', unique: true },
    items: [
      {
        productId: String,
        quantity: Number,
        price: Number,
      }
    ]
  }, { timestamps: true });
  
  const Cart = mongoose.model('Cart', cartSchema);
module.exports= Cart;