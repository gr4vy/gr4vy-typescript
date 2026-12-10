# NetworkTokenEnrollments

## Example Usage

```typescript
import { NetworkTokenEnrollments } from "@gr4vy/sdk/models/components";

let value: NetworkTokenEnrollments = {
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
};
```

## Fields

| Field                                                                                    | Type                                                                                     | Required                                                                                 | Description                                                                              | Example                                                                                  |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `items`                                                                                  | [components.NetworkTokenEnrollment](../../models/components/networktokenenrollment.md)[] | :heavy_check_mark:                                                                       | A list of items returned for this request.                                               |                                                                                          |
| `limit`                                                                                  | *number*                                                                                 | :heavy_minus_sign:                                                                       | The number of items for this page.                                                       | 20                                                                                       |
| `nextCursor`                                                                             | *string*                                                                                 | :heavy_minus_sign:                                                                       | The cursor pointing at the next page of items.                                           | ZXhhbXBsZTE                                                                              |
| `previousCursor`                                                                         | *string*                                                                                 | :heavy_minus_sign:                                                                       | The cursor pointing at the previous page of items.                                       | Xkjss7asS                                                                                |