# @example-ecom/rest-client

HTTP client wrapper using the deprecated `request`/`request-promise` libraries with OAuth2 token propagation. Mirrors the Java Feign client library.

## Usage

```javascript
var ServiceClient = require('@example-ecom/rest-client');

var client = new ServiceClient('http://product-service:3080', function() {
  return Promise.resolve(token);
});

client.get('/api/products').then(function(result) { ... });
client.post('/api/orders', orderData).then(function(result) { ... });
```

## Testing

```bash
npm test
```
