# NetworkTokenEnrollmentAcquirer

## Example Usage

```typescript
import { NetworkTokenEnrollmentAcquirer } from "@gr4vy/sdk/models/components";

let value: NetworkTokenEnrollmentAcquirer = {
  id: "40000000079",
  merchantId: "MID1234567890",
};
```

## Fields

| Field                                | Type                                 | Required                             | Description                          | Example                              |
| ------------------------------------ | ------------------------------------ | ------------------------------------ | ------------------------------------ | ------------------------------------ |
| `id`                                 | *string*                             | :heavy_check_mark:                   | The acquirer's ID with Visa.         | 40000000079                          |
| `merchantId`                         | *string*                             | :heavy_check_mark:                   | The merchant's ID with the acquirer. | MID1234567890                        |