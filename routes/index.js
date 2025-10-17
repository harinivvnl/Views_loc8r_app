const express = require('express');
const router = express.Router();
const ctrlLocations = require('../controllers/location');
const ctrlOthers = require('../controllers/others');
const ctrlMain = require('../controllers/main');


router.get('/', ctrlLocations.homelist);
router.get('/locations', ctrlLocations.locationInfo);
router.get('/location1', ctrlLocations.locationInfo1);
router.get('/location2', ctrlLocations.locationInfo2);
router.get('/location/review/new', ctrlLocations.addReview);
router.get('/about', ctrlOthers.about);
router.get('/signin', ctrlMain.signin);
router.get('/review', ctrlMain.review);
router.get('/register', (req, res) => {
    res.render('register', { title: 'Register' });
});


module.exports = router;




