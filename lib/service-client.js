'use strict';

var rp = require('request-promise');

function ServiceClient(baseUrl, getToken) {
  this.baseUrl = baseUrl;
  this.getToken = getToken || function() { return Promise.resolve(null); };
}

ServiceClient.prototype.get = function(path) {
  var self = this;
  return self.getToken().then(function(token) {
    var options = {
      uri: self.baseUrl + path,
      json: true
    };
    if (token) {
      options.headers = { 'Authorization': 'Bearer ' + token };
    }
    return rp(options);
  });
};

ServiceClient.prototype.post = function(path, body) {
  var self = this;
  return self.getToken().then(function(token) {
    var options = {
      method: 'POST',
      uri: self.baseUrl + path,
      body: body,
      json: true
    };
    if (token) {
      options.headers = { 'Authorization': 'Bearer ' + token };
    }
    return rp(options);
  });
};

ServiceClient.prototype.put = function(path, body) {
  var self = this;
  return self.getToken().then(function(token) {
    var options = {
      method: 'PUT',
      uri: self.baseUrl + path,
      body: body,
      json: true
    };
    if (token) {
      options.headers = { 'Authorization': 'Bearer ' + token };
    }
    return rp(options);
  });
};

ServiceClient.prototype.delete = function(path) {
  var self = this;
  return self.getToken().then(function(token) {
    var options = {
      method: 'DELETE',
      uri: self.baseUrl + path,
      json: true
    };
    if (token) {
      options.headers = { 'Authorization': 'Bearer ' + token };
    }
    return rp(options);
  });
};

module.exports = ServiceClient;
