# ThreeDSecureData

Pass through 3-D Secure data to support external 3-D Secure authorisation. If using an external 3-D Secure provider, you should not pass a `redirect_url` in the `payment_method` object for a transaction.


## Supported Types

### `components.ThreeDSecureDataV1`

```typescript
const value: components.ThreeDSecureDataV1 = {
  version: "2.1.0",
  directoryResponse: "C",
  cavv: "3q2+78r+ur7erb7vyv66vv8=",
  eci: "05",
  authenticationResponse: "Y",
  cavvAlgorithm: "A",
  xid: "12345",
};
```

### `components.ThreeDSecureDataV2`

```typescript
const value: components.ThreeDSecureDataV2 = {
  version: "2.1.0",
  directoryResponse: "C",
};
```

