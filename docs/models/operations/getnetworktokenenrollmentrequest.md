# GetNetworkTokenEnrollmentRequest

## Example Usage

```typescript
import { GetNetworkTokenEnrollmentRequest } from "@gr4vy/sdk/models/operations";

let value: GetNetworkTokenEnrollmentRequest = {
  merchantAccountId: "merchant-12345",
  networkTokenEnrollmentId: "b0a3c3f2-6a8e-4d2e-9a43-1f6f3b1c2d10",
};
```

## Fields

| Field                                   | Type                                    | Required                                | Description                             | Example                                 |
| --------------------------------------- | --------------------------------------- | --------------------------------------- | --------------------------------------- | --------------------------------------- |
| `merchantAccountId`                     | *string*                                | :heavy_check_mark:                      | The ID of the merchant account.         | merchant-12345                          |
| `networkTokenEnrollmentId`              | *string*                                | :heavy_check_mark:                      | The ID of the network token enrollment. | b0a3c3f2-6a8e-4d2e-9a43-1f6f3b1c2d10    |