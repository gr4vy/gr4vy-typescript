# ListNetworkTokenEnrollmentsResponse

## Example Usage

```typescript
import { ListNetworkTokenEnrollmentsResponse } from "@gr4vy/sdk/models/operations";

let value: ListNetworkTokenEnrollmentsResponse = {
  result: {
    items: [
      {
        id: "b0a3c3f2-6a8e-4d2e-9a43-1f6f3b1c2d10",
        merchantAccountId: "merchant-12345",
        scheme: "visa",
        status: "succeeded",
        appId: "89e15184-ec62-4c54-9921-5c4817c17487",
        acceptExistingRegistration: false,
        createdAt: new Date("2013-07-16T19:23:00.000+00:00"),
        updatedAt: new Date("2013-07-16T19:23:00.000+00:00"),
      },
    ],
  },
};
```

## Fields

| Field                                                                                    | Type                                                                                     | Required                                                                                 | Description                                                                              |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `result`                                                                                 | [components.NetworkTokenEnrollments](../../models/components/networktokenenrollments.md) | :heavy_check_mark:                                                                       | N/A                                                                                      |