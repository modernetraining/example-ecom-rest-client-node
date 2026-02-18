'use strict';

var rp = require('request-promise');
var url = require('url');
var querystring = require('querystring');

function ServiceClient(baseUrl, getToken) {
  this.baseUrl = baseUrl;
  this.getToken = getToken || function() { return Promise.resolve(null); };
}

ServiceClient.prototype.resolveUrl = function(path, params) {
  var parsed = url.parse(this.baseUrl);
  parsed.pathname = path;
  if (params && Object.keys(params).length > 0) {
    parsed.search = querystring.stringify(params);
  }
  return url.format(parsed);
};

ServiceClient.prototype.get = function(path, params) {
  var self = this;
  return self.getToken().then(function(token) {
    var resolvedUri = self.resolveUrl(path, params);
    var options = {
      uri: resolvedUri,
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
