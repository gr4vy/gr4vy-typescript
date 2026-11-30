# DlocalUPIOptions

## Example Usage

```typescript
import { DlocalUPIOptions } from "@gr4vy/sdk/models/components";

let value: DlocalUPIOptions = {};
```

## Fields

| Field                                                                                                                          | Type                                                                                                                           | Required                                                                                                                       | Description                                                                                                                    | Example                                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| `subscription`                                                                                                                 | [components.DlocalUPISubscriptionOptions](../../models/components/dlocalupisubscriptionoptions.md)                             | :heavy_minus_sign:                                                                                                             | Passes `subscription` data to the dLocal API when enrolling a UPI recurring mandate. Required to tokenize a recurring payment. | {<br/>"amount": {<br/>"max_value": "500.00",<br/>"type": "VARIABLE"<br/>},<br/>"frequency": "MONTHLY"<br/>}                    |