import crypto from "node:crypto";

export type CashfreeEnv = "sandbox" | "production";

export type CashfreeConfig = {
  appId: string;
  secretKey: string;
  environment: CashfreeEnv;
};

export type CashfreeOrderResponse = {
  cf_order_id?: string;
  order_id: string;
  payment_session_id: string;
  order_status: string;
};

export type CashfreePaymentItem = {
  cf_payment_id?: string | number;
  payment_status?: string;
  payment_message?: string;
  payment_group?: string;
};

export type NormalizedPaymentState = "PAID" | "PENDING" | "FAILED";

export class CashfreeApiError extends Error {
  statusCode: number;
  constructor(message: string, statusCode = 502) {
    super(message);
    this.name = "CashfreeApiError";
    this.statusCode = statusCode;
  }
}

export const PREMIUM_PRICE_INR = 500;
export const PREMIUM_DURATION_DAYS = 365;

export function getCashfreeBaseUrl(environment: CashfreeEnv): string {
  return environment === "production"
    ? "https://api.cashfree.com/pg"
    : "https://sandbox.cashfree.com/pg";
}

function getCashfreeHeaders(config: CashfreeConfig): Record<string, string> {
  return {
    "Content-Type": "application/json",
    "x-api-version": "2023-08-01",
    "x-client-id": config.appId,
    "x-client-secret": config.secretKey,
  };
}

export async function createCashfreeOrder(
  config: CashfreeConfig,
  params: {
    orderId: string;
    amount: number;
    currency?: string;
    customerId: string;
    customerName: string;
    customerEmail: string;
    customerPhone?: string;
    returnUrl: string;
    notifyUrl?: string;
  },
): Promise<CashfreeOrderResponse> {
  const response = await fetch(`${getCashfreeBaseUrl(config.environment)}/orders`, {
    method: "POST",
    headers: getCashfreeHeaders(config),
    body: JSON.stringify({
      order_id: params.orderId,
      order_amount: params.amount,
      order_currency: params.currency ?? "INR",
      customer_details: {
        customer_id: params.customerId,
        customer_name: params.customerName,
        customer_email: params.customerEmail,
        customer_phone: params.customerPhone || "9999999999",
      },
      order_meta: {
        return_url: params.returnUrl,
        ...(params.notifyUrl ? { notify_url: params.notifyUrl } : {}),
      },
    }),
  });

  const data = (await response.json().catch(() => ({}))) as Partial<CashfreeOrderResponse> & {
    message?: string;
  };

  if (!response.ok || !data.payment_session_id || !data.order_id) {
    throw new CashfreeApiError(data.message || `Cashfree order creation failed (${response.status})`);
  }

  return data as CashfreeOrderResponse;
}

export async function fetchCashfreeOrderStatus(
  config: CashfreeConfig,
  orderId: string,
): Promise<{
  state: NormalizedPaymentState;
  orderStatus: string;
  providerPaymentId: string | null;
  message: string;
}> {
  const headers = getCashfreeHeaders(config);
  const baseUrl = getCashfreeBaseUrl(config.environment);

  const [orderRes, paymentsRes] = await Promise.all([
    fetch(`${baseUrl}/orders/${encodeURIComponent(orderId)}`, { headers }),
    fetch(`${baseUrl}/orders/${encodeURIComponent(orderId)}/payments`, { headers }),
  ]);

  const orderData = (await orderRes.json().catch(() => ({}))) as {
    order_status?: string;
    message?: string;
  };

  if (!orderRes.ok || !orderData.order_status) {
    throw new CashfreeApiError(orderData.message || `Failed to fetch Cashfree order (${orderRes.status})`);
  }

  const paymentsData = paymentsRes.ok
    ? ((await paymentsRes.json().catch(() => [])) as CashfreePaymentItem[])
    : [];
  const paymentsList = Array.isArray(paymentsData) ? paymentsData : [];

  const successPayment = paymentsList.find(
    (p) => p.payment_status?.toUpperCase() === "SUCCESS",
  );
  const pendingPayment = paymentsList.find(
    (p) => p.payment_status?.toUpperCase() === "PENDING",
  );
  const failedPayment = paymentsList.find((p) =>
    ["FAILED", "CANCELLED", "USER_DROPPED", "VOID", "FLAGGED"].includes(
      (p.payment_status || "").toUpperCase(),
    ),
  );

  const orderStatus = orderData.order_status.toUpperCase();

  if (orderStatus === "PAID" || successPayment) {
    return {
      state: "PAID",
      orderStatus,
      providerPaymentId: successPayment?.cf_payment_id ? String(successPayment.cf_payment_id) : null,
      message: successPayment?.payment_message || "Payment verified successfully.",
    };
  }

  if (
    orderStatus === "EXPIRED" ||
    orderStatus === "TERMINATED" ||
    orderStatus === "TERMINATION_REQUESTED" ||
    (failedPayment && !pendingPayment)
  ) {
    return {
      state: "FAILED",
      orderStatus,
      providerPaymentId: failedPayment?.cf_payment_id ? String(failedPayment.cf_payment_id) : null,
      message: failedPayment?.payment_message || "Payment was not completed or failed.",
    };
  }

  return {
    state: "PENDING",
    orderStatus,
    providerPaymentId: pendingPayment?.cf_payment_id ? String(pendingPayment.cf_payment_id) : null,
    message: pendingPayment?.payment_message || "Payment is still pending confirmation.",
  };
}

export function verifyCashfreeWebhookSignature(
  rawBody: string,
  timestamp: string | undefined,
  signature: string | undefined,
  secretKey: string,
): boolean {
  if (!rawBody || !timestamp || !signature || !secretKey) return false;
  const expected = crypto
    .createHmac("sha256", secretKey)
    .update(`${timestamp}${rawBody}`)
    .digest("base64");
  const expectedBuf = Buffer.from(expected, "utf8");
  const receivedBuf = Buffer.from(signature, "utf8");
  if (expectedBuf.length !== receivedBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, receivedBuf);
}
