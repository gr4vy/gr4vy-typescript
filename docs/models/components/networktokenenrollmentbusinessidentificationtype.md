# NetworkTokenEnrollmentBusinessIdentificationType

Visa's business identification types, without the personal IDs (`SSN`,
`SIN`) and `BID`, which requires contacting Visa first.

## Example Usage

```typescript
import { NetworkTokenEnrollmentBusinessIdentificationType } from "@gr4vy/sdk/models/components";

let value: NetworkTokenEnrollmentBusinessIdentificationType = "CL";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"ABN" | "ACN" | "BIN" | "BIR" | "BN" | "BRN" | "BRNO" | "CL" | "CLN" | "CNPJ" | "CORPORATE_NUMBER" | "CR" | "CUIT" | "EDRPOU" | "EIN" | "HKBR" | "INI" | "NATIONAL_ID" | "NIB" | "NID" | "NZBN" | "PAN" | "RFC" | "RNC" | "RUC" | "RUT" | "TC" | "UEN" | "USCI" | "VAT" | Unrecognized<string>
```