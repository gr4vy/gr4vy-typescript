# Frequency

Indicates the frequency for the subscription. Allowed values are: `WEEKLY`, `MONTHLY`, `SEMI_ANNUAL`, `ANNUAL`.

## Example Usage

```typescript
import { Frequency } from "@gr4vy/sdk/models/components";

let value: Frequency = "MONTHLY";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"WEEKLY" | "MONTHLY" | "SEMI_ANNUAL" | "ANNUAL" | Unrecognized<string>
```