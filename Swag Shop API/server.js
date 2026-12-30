var express = require('express');
var app = express();
var bodyParser = require('body-parser');
var mongoose = require('mongoose');
//var db = mongoose.connect('mongodb://localhost/swag-shop');


var db = mongoose.connect('mongodb://127.0.0.1:27017/swag-shop')
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.error("Connection error:", err));

var Product = require('./model/product');
var WishList = require('./model/wishlist');

//Allow all requests from all domains & localhost
app.all('/*', function(req, res, next) {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "X-Requested-With, Content-Type, Accept");
  res.header("Access-Control-Allow-Methods", "POST, GET");
  next();
});


app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended: false}));

/*app.post('/product', function(request, response) {
    var product = new Product();
    product.title = request.body.title;
    product.price = request.body.price;
    product.save(function(err, savedProduct) {
       if (err) {
           response.status(500).send({error:"Could not save product"});
       } else {
           response.send(savedProduct);
       }
    });
});

app.get('/product', function(request, response) {

    Product.find({},function(err, products) {
        if (err) {
            response.status(500).send({error: "Could not fetch products"});
        } else {
            response.send(products);
        }
    });
});

app.get('/wishlist', function(request, response) {
   WishList.find({}).populate({path:'products', model: 'Product'}).exec(function(err, wishLists) {
       if (err) {
           response.status(500).send({error:"Could not fetch wishlists"});
       } else {
           response.status(200).send(wishLists);
       }
   })
});

app.post('/wishlist', function(request, response) {
    var wishList = new WishList();
    wishList.title = request.body.title;

    wishList.save(function(err, newWishList) {
       if (err) {
           response.status(500).send({error: "Could not create wishlist"});
       } else {
           response.send(newWishList);
       }
    });
});

app.put('/wishlist/product/add', function(request, response) {
   Product.findOne({_id: request.body.productId}, function(err, product) {
       if (err) {
           response.status(500).send({error:"Could not add item to wishlist"});
       } else {
           WishList.update({_id:request.body.wishListId}, {$addToSet:{products: product._id}}, function(err, wishList) {
               if (err) {
                   response.status(500).send({error:"Could not add item to wishlist"});
               } else {
                   response.send("Successfully added to wishlist");
               }
           });
       }
   })
});*/

app.post('/product', async (request, response) => {
    try {
        var product = new Product();
        product.title = request.body.title;
        product.price = request.body.price;
        var savedProduct = await product.save();
        response.send(savedProduct);
    } catch (err) {
        response.status(500).send({error: "Could not save product"});
    }
});

/*app.get('/product', async (request, response) => {
    try {
        var products = await Product.find({});
        response.send(products);
    } catch (err) {
        response.status(500).send({error: "Could not fetch products"});
    }
});*/

app.get('/product', async (request, response) => {
    try {
        var products = await Product.find({});
        response.send(products);
    } catch (err) {
        // Change this line to show err.message:
        response.status(500).send({ error: err.message });
    }
});

app.get('/wishlist', async (request, response) => {
    try {
        var wishLists = await WishList.find({}).populate({path: 'products', model: 'Product'});
        response.status(200).send(wishLists);
    } catch (err) {
        response.status(500).send({error: "Could not fetch wishlists"});
    }
});

app.post('/wishlist', async (request, response) => {
    try {
        var wishList = new WishList();
        wishList.title = request.body.title;
        var newWishList = await wishList.save();
        response.send(newWishList);
    } catch (err) {
        response.status(500).send({error: "Could not create wishlist"});
    }
});

app.put('/wishlist/product/add', async (request, response) => {
    try {
        var product = await Product.findOne({_id: request.body.productId});
        if (!product) {
            return response.status(500).send({error: "Could not add item to wishlist"});
        }
        var wishList = await WishList.updateOne(
            {_id: request.body.wishListId},
            {$addToSet: {products: product._id}}
        );
        response.send("Successfully added to wishlist");
    } catch (err) {
        response.status(500).send({error: "Could not add item to wishlist"});
    }
});

app.listen(3004, function() {
    console.log("Swag Shop API running on port 3004...");
});
