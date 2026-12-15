# NetworkTokenEnrollmentBusinessIdentification

## Example Usage

```typescript
import { NetworkTokenEnrollmentBusinessIdentification } from "@gr4vy/sdk/models/components";

let value: NetworkTokenEnrollmentBusinessIdentification = {
  type: "PAN",
  value: "GB348148539",
};
```

## Fields

| Field                                                                                                                                      | Type                                                                                                                                       | Required                                                                                                                                   | Description                                                                                                                                | Example                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `type`                                                                                                                                     | [components.NetworkTokenEnrollmentBusinessIdentificationType](../../models/components/networktokenenrollmentbusinessidentificationtype.md) | :heavy_check_mark:                                                                                                                         | Visa's business identification types, without the personal IDs (`SSN`,<br/>`SIN`) and `BID`, which requires contacting Visa first.         |                                                                                                                                            |
| `value`                                                                                                                                    | *string*                                                                                                                                   | :heavy_check_mark:                                                                                                                         | The business identification value. Its length and allowed characters depend on the `type`.                                                 | GB348148539                                                                                                                                |