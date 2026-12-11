import { randomUUID } from "node:crypto";
import jwt, { JwtPayload } from "jsonwebtoken";
import type { StringValue } from "ms";
import snakeCaseKeys from "snakecase-keys";

import { CartItem, CheckoutSessionCreate } from "../models/components";
import { SDK_METADATA } from "./config";
import { getKeyId } from "./helpers";

import type { Gr4vy } from "../sdk/sdk";

/**
 * Helper method for generating a bearer token for use with the SDK
 */
export const withToken = (options: {
  privateKey: string;
  scopes?: JWTScope[] | string[];
  expiresIn?: StringValue;
}): (() => Promise<string>) => {
  const {
    privateKey,
    scopes = [JWTScope.ReadAll, JWTScope.WriteAll],
    expiresIn = "30s",
  } = options;

  if (!privateKey) {
    throw new Error("Private key is null, undefined or empty");
  }

  return async (): Promise<string> => {
    const bearerAuth = await getToken({ privateKey, scopes, expiresIn });
    return bearerAuth;
  };
};

/**
 * Helper method for generating a bearer token for use with and without the SDK
 */
export const getToken = async (options: {
  privateKey: string;
  expiresIn?: StringValue;
  scopes?: JWTScope[] | string[];
  embedParams?: EmbedParams;
  checkoutSessionId?: string;
}): Promise<string> => {
  const {
    privateKey,
    checkoutSessionId,
    embedParams,
    scopes = [JWTScope.ReadAll, JWTScope.WriteAll],
    expiresIn = "30s",
  } = options;

  const keyid = await getKeyId(privateKey);
  const claims: Claims = { scopes };

  if (checkoutSessionId) {
    claims["checkout_session_id"] = checkoutSessionId;
  }

  if (scopes.includes(JWTScope.Embed) && embedParams) {
    const connOptions =
      embedParams.connectionOptions ??
      (embedParams as Record<string, any>)["connection_options"];
    claims["embed"] = snakeCaseKeys(embedParams, { exclude: ["metadata"] });
    if (connOptions !== undefined) {
      claims["embed"]["connection_options"] = connOptions;
    }
  }

  return jwt.sign(claims, privateKey, {
    algorithm: "ES512",
    keyid,
    jwtid: randomUUID(),
    expiresIn: expiresIn,
    notBefore: "0s",
    issuer: SDK_METADATA.userAgent,
  });
};

export const updateToken = async (options: {
  token: string
  privateKey: string;
  expiresIn?: StringValue;
  scopes?: JWTScope[] | string[];
  embedParams?: EmbedParams;
  checkoutSessionId?: string;
}): Promise<string> => {
  const {
    token,
    privateKey,
    scopes,
    checkoutSessionId,
    embedParams,
    expiresIn = "30s",
  } = options;

  const payload = jwt.verify(token, privateKey, {
    algorithms: ['ES512'],
    ignoreExpiration: true,
  }) as JwtPayload | Claims


  return getToken({
    privateKey,
    scopes: scopes ?? payload.scopes,
    expiresIn,
    embedParams: embedParams ?? payload.embed,
    checkoutSessionId: checkoutSessionId ?? payload.checkout_session_id
  })
}

/**
 * Helper method for generating a bearer token for use with Embed
 */
export const getEmbedToken = async (options: {
  privateKey: string;
  embedParams?: EmbedParams;
  checkoutSessionId?: string;
}): Promise<string> => {
  return getToken({
    ...options,
    scopes: [JWTScope.Embed],
    expiresIn: '1h'
   })
}

/**
 * Helper method that creates a checkout session and returns an Embed token with
 * the new checkout session ID baked in.
 *
 * This is a convenience wrapper around `getEmbedToken` for the common Embed flow
 * where every transaction should be tied to a checkout session. It uses the
 * provided (already authenticated) SDK client to create the checkout session,
 * then signs an Embed token that pins the resulting `checkout_session_id`.
 */
export const getEmbedTokenWithCheckoutSession = async (options: {
  client: Gr4vy;
  privateKey: string;
  embedParams?: EmbedParams;
  /** Optional checkout session body to seed cart items, metadata, and so on. */
  checkoutSession?: CheckoutSessionCreate;
  /** Optional merchant account ID override. Defaults to the client's configured one. */
  merchantAccountId?: string;
}): Promise<string> => {
  const { client, privateKey, embedParams, checkoutSession, merchantAccountId } =
    options;

  const session = await client.checkoutSessions.create(
    checkoutSession,
    merchantAccountId,
  );

  return getEmbedToken({
    privateKey,
    ...(embedParams ? { embedParams } : {}),
    checkoutSessionId: session.id,
  });
};

/**
 * Short hands for scopes. Strings can be used as well.
 */
export enum JWTScope {
  ReadAll = "*.read",
  WriteAll = "*.write",
  Embed = "embed",
  AntiFraudServiceDefinitionsRead = "anti-fraud-service-definitions.read",
  AntiFraudServiceDefinitionsWrite = "anti-fraud-service-definitions.write",
  AntiFraudServicesRead = "anti-fraud-services.read",
  AntiFraudServicesWrite = "anti-fraud-services.write",
  ApiKeyPairsRead = "api-key-pairs.read",
  ApiKeyPairsWrite = "api-key-pairs.write",
  ApiLogsRead = "api-logs.read",
  ApiLogsWrite = "api-logs.write",
  ApplePayCertificatesRead = "apple-pay-certificates.read",
  ApplePayCertificatesWrite = "apple-pay-certificates.write",
  AuditLogsRead = "audit-logs.read",
  AuditLogsWrite = "audit-logs.write",
  BinCheckerRead = "bin-checker.read",
  BinCheckerWrite = "bin-checker.write",
  BuyersRead = "buyers.read",
  BuyersWrite = "buyers.write",
  BuyersBillingDetailsRead = "buyers.billing-details.read",
  BuyersBillingDetailsWrite = "buyers.billing-details.write",
  CardSchemeDefinitionsRead = "card-scheme-definitions.read",
  CardSchemeDefinitionsWrite = "card-scheme-definitions.write",
  CheckoutSessionsRead = "checkout-sessions.read",
  CheckoutSessionsWrite = "checkout-sessions.write",
  ConnectionsRead = "connections.read",
  ConnectionsWrite = "connections.write",
  DigitalWalletsRead = "digital-wallets.read",
  DigitalWalletsWrite = "digital-wallets.write",
  FlowsRead = "flows.read",
  FlowsWrite = "flows.write",
  GiftCardServiceDefinitionsRead = "gift-card-service-definitions.read",
  GiftCardServiceDefinitionsWrite = "gift-card-service-definitions.write",
  GiftCardServicesRead = "gift-card-services.read",
  GiftCardServicesWrite = "gift-card-services.write",
  GiftCardsRead = "gift-cards.read",
  GiftCardsWrite = "gift-cards.write",
  MerchantAccountsRead = "merchant-accounts.read",
  MerchantAccountsWrite = "merchant-accounts.write",
  PaymentLinksRead = "payment-links.read",
  PaymentLinksWrite = "payment-links.write",
  PaymentMethodDefinitionsRead = "payment-method-definitions.read",
  PaymentMethodDefinitionsWrite = "payment-method-definitions.write",
  PaymentMethodsRead = "payment-methods.read",
  PaymentMethodsWrite = "payment-methods.write",
  PaymentMethodsDetokenizationRead = "payment-methods.detokenization.read",
  PaymentOptionsRead = "payment-options.read",
  PaymentOptionsWrite = "payment-options.write",
  PaymentServiceDefinitionsRead = "payment-service-definitions.read",
  PaymentServiceDefinitionsWrite = "payment-service-definitions.write",
  PaymentServicesRead = "payment-services.read",
  PaymentServicesWrite = "payment-services.write",
  PayoutsRead = "payouts.read",
  PayoutsWrite = "payouts.write",
  ReportsRead = "reports.read",
  ReportsWrite = "reports.write",
  RolesRead = "roles.read",
  RolesWrite = "roles.write",
  ThreeDSScenariosRead = "three-ds-scenarios.read",
  ThreeDSScenariosWrite = "three-ds-scenarios.write",
  TransactionsRead = "transactions.read",
  TransactionsWrite = "transactions.write",
  UsersMeRead = "users.me.read",
  UsersMeWrite = "users.me.write",
  VaultForwardRead = "vault-forward.read",
  VaultForwardWrite = "vault-forward.write",
  VaultForwardAuthenticationsRead = "vault-forward-authentications.read",
  VaultForwardAuthenticationsWrite = "vault-forward-authentications.write",
  VaultForwardConfigsRead = "vault-forward-configs.read",
  VaultForwardConfigsWrite = "vault-forward-configs.write",
  VaultForwardDefinitionsRead = "vault-forward-definitions.read",
  VaultForwardDefinitionsWrite = "vault-forward-definitions.write",
  WebhookSubscriptionsRead = "webhook-subscriptions.read",
  WebhookSubscriptionsWrite = "webhook-subscriptions.write",
}

/**
 * Parameters that can be pinned using Embed
 */
export type EmbedParams = {
  amount: number;
  currency: string;
  buyerId?: string;
  buyerExternalIdentifier?: string;
  metadata?: Record<string, string>;
  cartItems?: Array<CartItem>;
  merchantAccountId?: string;
  connectionOptions?: Record<string, any>;
};

/**
 * Claims that can be embedded in the JWT
 */
type Claims = {
  scopes: JWTScope[] | string[];
  checkout_session_id?: string;
  embed?: Record<string, unknown>;
};
