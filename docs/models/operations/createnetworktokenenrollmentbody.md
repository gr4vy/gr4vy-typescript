# CreateNetworkTokenEnrollmentBody


## Supported Types

### `components.VisaNetworkTokenEnrollmentCreate`

```typescript
const value: components.VisaNetworkTokenEnrollmentCreate = {
  scheme: "visa",
  legalName: "Example Brand Ltd",
  websiteUrl: "https://www.example.com",
  city: "London",
  country: "DE",
  contactEmail: "payments@example.com",
  paymentAppName: "ExampleBrandWeb",
};
```

### `components.MastercardNetworkTokenEnrollmentCreate`

```typescript
const value: components.MastercardNetworkTokenEnrollmentCreate = {
  scheme: "mastercard",
  legalName: "Example Brand Ltd",
  displayName: "Example Brand",
  websiteUrl: "https://www.example.com",
};
```

