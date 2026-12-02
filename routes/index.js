var express = require('express');
const movie = require('../public/models/movie');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});


router.get("/all", (req, res) => {
  movie.find({})
    .then((docs) => res.json(docs))
    .catch((err) => console.log(err))
})

router.post('/add', function (req, res) {
  var pl = req.body;
  movie.create(pl)
    .then(() => res.json({ "status": "movies added successfully" }))
    .catch((err) => console.log(err))
})
router .get("/movie",(req,res)=>{
  var search = req.query.search;
  movie.find({
    $or:[
      {
        movieName:{$regex:search,$options:"i"}
      },
      {
        movieLocation:{$regex:search,$options:"i"}
      },
      
    ]
  })
  .then((data)=>res.json(data))
  .catch((err)=>console.log(err))
})

module.exports = router;

