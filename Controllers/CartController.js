const Cart=require("../Models/CartModel")
exports.Cart = async (req, res) => {
    try {
        const { items } = req.body;  // array of { productId, quantity, price }
        let cart = await Cart.findOne({ userId: req.params.userId });
    
        if (cart) {
          cart.items = items;  // replace existing items with new items
        } else {
          cart = new Cart({ userId: req.params.userId, items });
        }
    
        await cart.save();
        res.json({ message: 'Cart updated', cart });
      } catch (error) {
        res.status(500).json({ error: error.message });
      }
  };
  
exports.GetCart=async (req,res)=>{
    try {
        const cart = await Cart.findOne({ userId: req.params.userId });
        if (!cart) return res.status(404).json({ error: 'Cart not found' });
        res.json(cart);
      } catch (error) {
        res.status(500).json({ error: error.message });
      }
};