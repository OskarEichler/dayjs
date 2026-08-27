export default (function (o, c, d) {
  var sortBy = function sortBy(method, dates) {
    if (dates.length === 1 && Array.isArray(dates[0])) {
      var _dates = dates;
      dates = _dates[0];
    }

    var result = null;

    for (var i = 0; i < dates.length; i += 1) {
      var date = dates[i];

      if (date && (!result || !date.isValid() || date[method](result))) {
        result = date;
      }
    }

    return result;
  };

  d.max = function () {
    return sortBy('isAfter', arguments); // eslint-disable-line prefer-rest-params
  };

  d.min = function () {
    return sortBy('isBefore', arguments); // eslint-disable-line prefer-rest-params
  };
});