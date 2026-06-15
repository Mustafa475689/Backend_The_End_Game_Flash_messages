var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res) {
  res.render('index');
});

router.get('/failed', function(req, res) {
  req.flash('age', 21);
  req.flash('name', 'Mustafa');
  res.send("failed")
});

router.get('/check', function(req, res) {
  console.log(
    req.flash('age'), 
    req.flash('name')
  );
  res.send("termial deakho")
});
//  we learned connect-flash:

module.exports = router;
