const prductSchema=require('../model/products');
const SoldItemsSchema=require('../model/soldProducts');

const addProducts = async (req, res) => {
  try {
      const { name, quantity, image } = req.body;
      const existingProduct = await prductSchema.findOne({ name: name });

      if (existingProduct) {
          return res.status(200).json({ msg:"Item already exists" });
      }
      const quantityNum = Number(quantity);
      const data = await prductSchema.create({ name: name, quantity: quantityNum, image: image });

      res.status(200).json({msg:'Item added successfully'});
  } catch (error) {
      console.log(error);
      res.status(500).json({ msg: "Internal server error" });
  }
};
const UpdateQuantity = async (req, res) => {
    try {
      const { id } = req.params;
      const { quantity, action } = req.body;

      const quantityNum = Number(quantity);
  
      // Find the product by ID
      const product = await prductSchema.findById(id);
      if (!product) {
        return res.status(404).json({ msg: 'Product not found.' });
      }
  
      // Handle increment action
      if (action === 'inc') {
        product.quantity += quantityNum;
        await product.save();
        return res.status(200).json({ msg: 'Quantity increased successfully.' });
      }
  
      // Handle decrement action
      if (action === 'dec') {
        if (product.quantity >= quantityNum) {
          product.quantity -= quantityNum;
          await product.save();
  
          // Check if the product already exists in the SoldItems collection
          const soldProduct = await SoldItemsSchema.findOne({ name: product.name });
  
          if (soldProduct) {
            // Update the existing sold product's quantity
            soldProduct.quantity += quantityNum;
            await soldProduct.save();
            return res.status(200).json({ msg: 'Quantity updated in sold items.' });
          } else {
            // Create a new entry in the SoldItems collection
            await SoldItemsSchema.create({
              name: product.name,
              quantity: quantityNum,
              image: product.image,
            });
            return res.status(200).json({ msg: 'Quantity decreased successfully.' });
          }
        } else {
          return res.status(200).json({ msg: 'Insufficient quantity.' });
        }
      }
  
      // Handle invalid action
      return res.status(400).json({ msg: 'Invalid action.' });
    } catch (error) {
      console.error('Error updating quantity:', error);
      res.status(500).json({ msg: 'Failed to update quantity.', error: error.message });
    }
  };

const getProductsgt=async(req,res)=>{
    try {
        const products = await prductSchema.find({ quantity: { $gt: 0 } });
        res.status(200).json(products);
    } catch (error) {
        console.log(error);
    }
}

const getProductseq=async(req,res)=>{
    try {
        const products = await prductSchema.find({ quantity: { $eq: 0 } });
        res.status(200).json(products);
    } catch (error) {
        console.log(error);
    }
}

const getSoldProducts=async(req,res)=>{
    try {
        const products = await SoldItemsSchema.find({ quantity: { $gt: 0 } });
        res.status(200).json(products);
    } catch (error) {
        console.log(error);
    }
}

module.exports={addProducts,UpdateQuantity,getProductsgt,getProductseq,getSoldProducts}