module.exports.homelist = (req, res) => {
  res.render('index', {
    title: 'Home',
    pageHeader: {
      title: 'Loc8r',
      strapline: 'Find places to work with Wi-Fi near you!'
    }
  });
};


module.exports.locationInfo = (req, res) => {
  res.render('location-info', { title: 'Location Info' });
};


module.exports.locationInfo1 = (req, res) => {
  res.render('location-info1', { title: 'Location Info 1' });
};


module.exports.locationInfo2 = (req, res) => {
  res.render('location-info2', { title: 'Location Info 2' });
};


module.exports.addReview = (req, res) => {
  res.render('locations-review-form', { title: 'Add Review' });
};


