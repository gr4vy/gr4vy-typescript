# CreateNetworkTokenEnrollmentRequest

## Example Usage

```typescript
import { CreateNetworkTokenEnrollmentRequest } from "@gr4vy/sdk/models/operations";

let value: CreateNetworkTokenEnrollmentRequest = {
  merchantAccountId: "merchant-12345",
  requestBody: {
    acceptExistingRegistration: false,
    scheme: "visa",
    legalName: "Example Brand Ltd",
    websiteUrl: "https://www.example.com",
    city: "London",
    country: "DE",
    contactEmail: "payments@example.com",
    paymentAppName: "ExampleBrandWeb",
  },
};
```

## Fields

| Field                                         | Type                                          | Required                                      | Description                                   | Example                                       |
| --------------------------------------------- | --------------------------------------------- | --------------------------------------------- | --------------------------------------------- | --------------------------------------------- |
| `merchantAccountId`                           | *string*                                      | :heavy_check_mark:                            | The ID of the merchant account.               | merchant-12345                                |
| `requestBody`                                 | *operations.CreateNetworkTokenEnrollmentBody* | :heavy_check_mark:                            | N/A                                           |                                               |