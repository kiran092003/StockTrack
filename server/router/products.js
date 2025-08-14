const express=require("express");
const routers=express.Router();
const {addProducts,UpdateQuantity,getProductsgt, getProductseq,getSoldProducts}=require('../controller/products');
const {authenticationMiddleware}=require('../middleware/auth');


routers.route('/addProducts').post(addProducts,authenticationMiddleware);
routers.route('/UpdateQuantity/:id').post(UpdateQuantity,authenticationMiddleware);
routers.route('/getProductsgt').get(getProductsgt,authenticationMiddleware);
routers.route('/getProductseq').get(getProductseq,authenticationMiddleware);
routers.route('/getSoldProducts').get(getSoldProducts,authenticationMiddleware);


module.exports=routers;