
import "server-only";

import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY;

if (!resendApiKey) {
  throw new Error("RESEND_API_KEY is missing.");
}

export const resend = new Resend(resendApiKey);

export const SIGNAL_EMAIL_FROM =
  "EARNRAVE Signals <signals@earnrave.com>";
