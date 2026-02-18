'use strict';

var expect = require('chai').expect;
var nock = require('nock');
var ServiceClient = require('../lib/service-client');

describe('ServiceClient', function() {
  var baseUrl = 'http://test-service:3000';
  var client;

  beforeEach(function() {
    client = new ServiceClient(baseUrl, function() {
      return Promise.resolve('test-token');
    });
  });

  afterEach(function() {
    nock.cleanAll();
  });

  describe('get()', function() {
    it('should make GET request with auth header', function(done) {
      nock(baseUrl)
        .get('/api/test')
        .matchHeader('Authorization', 'Bearer test-token')
        .reply(200, { success: true, data: [1, 2, 3] });

      client.get('/api/test')
        .then(function(result) {
          expect(result.success).to.equal(true);
          expect(result.data).to.deep.equal([1, 2, 3]);
          done();
        })
        .catch(done);
    });
  });

  describe('post()', function() {
    it('should make POST request with body and auth header', function(done) {
      nock(baseUrl)
        .post('/api/test', { name: 'test' })
        .matchHeader('Authorization', 'Bearer test-token')
        .reply(200, { success: true, data: { id: 1, name: 'test' } });

      client.post('/api/test', { name: 'test' })
        .then(function(result) {
          expect(result.success).to.equal(true);
          expect(result.data.name).to.equal('test');
          done();
        })
        .catch(done);
    });
  });

  describe('without token', function() {
    it('should make request without auth header', function(done) {
      var noAuthClient = new ServiceClient(baseUrl);

      nock(baseUrl)
        .get('/api/test')
        .reply(200, { success: true });

      noAuthClient.get('/api/test')
        .then(function(result) {
          expect(result.success).to.equal(true);
          done();
        })
        .catch(done);
    });
  });
});
