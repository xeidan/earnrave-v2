
import "server-only";

const LOGO_URL =
  "https://isjymdcjuuwjlbpzwafd.supabase.co/storage/v1/object/public/branding/earnrave-logo.png";

const SIGNALS_URL = "https://app.earnrave.com/dashboard/signals";

type SignalTarget = {
  target_number: number;
  target_price: number;
};

type SignalData = {
  signal_code: string;
  pair: string;
  market: string;
  action: string;
  entry_price: number;
  stop_loss: number;
  targets?: SignalTarget[];
  status?: string;
};

type SignalEvent = {
  event_type:
    | "published"
    | "edited"
    | "cancelled"
    | "invalidated"
    | "record_result";

  signal: SignalData;
  old_values?: Record<string, unknown> | null;
  new_values?: Record<string, unknown> | null;
  note?: string | null;
  outcome?: string | null;
  final_r?: number | null;
  realised_pnl?: number | null;
  result_notes?: string | null;
};

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function formatPrice(value: unknown): string {
  if (value === null || value === undefined || value === "") {
    return "—";
  }

  return escapeHtml(value);
}

function formatLabel(value: string): string {
  return value
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function targetsHtml(targets: SignalTarget[] = []): string {
  if (!targets.length) return "";

  return targets
    .map(
      (target) => `
        <tr>
          <td style="padding:9px 0;font-size:12px;color:#A3A3A3;">
            Target ${escapeHtml(target.target_number)}
          </td>
          <td align="right" style="padding:9px 0;font-size:13px;font-weight:600;color:#FFFFFF;">
            ${formatPrice(target.target_price)}
          </td>
        </tr>
      `
    )
    .join("");
}

function signalDetailsHtml(signal: SignalData): string {
  return `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0"
      style="background-color:#090C0B;border:1px solid rgba(255,255,255,0.06);border-radius:14px;padding:16px;">

      <tr>
        <td colspan="2" style="padding-bottom:14px;">
          <span style="font-size:11px;color:#737373;letter-spacing:0.12em;">
            ${escapeHtml(signal.signal_code)}
          </span>
          <h2 style="margin:5px 0 0;font-size:20px;color:#FFFFFF;">
            ${escapeHtml(signal.pair.toUpperCase())}
          </h2>
          <p style="margin:5px 0 0;font-size:11px;color:#A3A3A3;">
            ${escapeHtml(signal.market)} ·
            <span style="color:${signal.action.toUpperCase() === "BUY" ? "#00D2B1" : "#F59E0B"};">
              ${escapeHtml(signal.action.toUpperCase())}
            </span>
          </p>
        </td>
      </tr>

      <tr>
        <td style="padding:9px 0;font-size:12px;color:#A3A3A3;">Entry price</td>
        <td align="right" style="font-size:13px;font-weight:600;color:#FFFFFF;">
          ${formatPrice(signal.entry_price)}
        </td>
      </tr>

      <tr>
        <td style="padding:9px 0;font-size:12px;color:#A3A3A3;">Stop loss</td>
        <td align="right" style="font-size:13px;font-weight:600;color:#FFFFFF;">
          ${formatPrice(signal.stop_loss)}
        </td>
      </tr>

      ${targetsHtml(signal.targets)}
    </table>
  `;
}

function changesHtml(
  oldValues?: Record<string, unknown> | null,
  newValues?: Record<string, unknown> | null
): string {
  if (!oldValues || !newValues) return "";

  const fields = [
    "signal_code",
    "pair",
    "action",
    "market",
    "entry_price",
    "stop_loss",
    "entry_note",
    "analysis",
    "targets",
  ];

  const changes = fields.filter(
    (field) =>
      JSON.stringify(oldValues[field]) !==
      JSON.stringify(newValues[field])
  );

  if (!changes.length) return "";

  const rows = changes
    .map(
      (field) => `
        <tr>
          <td style="padding:10px 0;font-size:11px;color:#A3A3A3;">
            ${escapeHtml(formatLabel(field))}
          </td>
          <td align="right" style="padding:10px 0;font-size:11px;color:#737373;text-decoration:line-through;">
            ${escapeHtml(
            field === "targets"
              ? JSON.stringify(oldValues[field] ?? [])
              : oldValues[field] ?? "—"
          )}
          </td>
          <td align="right" style="padding:10px 0;font-size:11px;color:#00D2B1;font-weight:600;">
            ${escapeHtml(
            field === "targets"
              ? JSON.stringify(newValues[field] ?? [])
              : newValues[field] ?? "—"
          )}
          </td>
        </tr>
      `
    )
    .join("");

  return `
    <div style="margin-top:20px;">
      <p style="font-size:11px;color:#00D2B1;font-weight:600;letter-spacing:0.12em;">
        WHAT CHANGED
      </p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
        ${rows}
      </table>
      <p style="font-size:10px;color:#737373;">
        Previous values are shown with a line through them.
      </p>
    </div>
  `;
}

function baseTemplate(
  eyebrow: string,
  heading: string,
  description: string,
  content: string
): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(heading)}</title>
</head>

<body style="margin:0;padding:0;background-color:#080A0A;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#FFFFFF;">

<table role="presentation" width="100%" cellpadding="0" cellspacing="0"
  style="background-color:#080A0A;padding:36px 16px;">

<tr>
<td align="center">

<table role="presentation" width="100%" cellpadding="0" cellspacing="0"
  style="max-width:460px;background-color:#0C0F0F;border:1px solid rgba(255,255,255,0.08);border-radius:24px;padding:32px 28px;">

<tr>
<td align="center" style="padding-bottom:24px;border-bottom:1px solid rgba(255,255,255,0.06);">
  <img src="${LOGO_URL}" alt="EarnRave" height="28"
    style="display:block;height:28px;width:auto;border:0;" />
</td>
</tr>

<tr>
<td style="padding-top:24px;">

<p style="margin:0 0 8px;font-size:11px;font-weight:600;letter-spacing:0.18em;text-transform:uppercase;color:#00D2B1;">
  ${escapeHtml(eyebrow)}
</p>

<h2 style="margin:0 0 10px;font-size:22px;font-weight:600;line-height:1.3;color:#FFFFFF;">
  ${escapeHtml(heading)}
</h2>

<p style="margin:0 0 22px;font-size:13px;line-height:1.6;color:#A3A3A3;">
  ${escapeHtml(description)}
</p>

${content}

</td>
</tr>

<tr>
<td align="center" style="padding-top:24px;">

<a href="${SIGNALS_URL}"
  style="display:inline-block;background-color:#00D2B1;color:#080A0A;text-decoration:none;font-size:12px;font-weight:700;padding:13px 22px;border-radius:10px;">
  View Signal
</a>

</td>
</tr>

<tr>
<td style="border-top:1px solid rgba(255,255,255,0.06);padding-top:18px;margin-top:24px;">
  <p style="margin:0;font-size:10px;line-height:1.7;color:#737373;text-align:center;">
    You are receiving this email because signal email alerts are enabled on your EarnRave account.
    <br />
    You can change your notification preferences in Settings.
  </p>
</td>
</tr>

</table>

</td>
</tr>
</table>
</body>
</html>
`;
}

export function buildSignalEmail(event: SignalEvent): {
  subject: string;
  html: string;
} {
  const signal = event.signal;
  const details = signalDetailsHtml(signal);

  switch (event.event_type) {
    case "published":
      return {
        subject: `New Signal: ${signal.pair.toUpperCase()} ${signal.action.toUpperCase()}`,
        html: baseTemplate(
          "NEW SIGNAL PUBLISHED",
          "A new trading signal is live",
          "A new trading opportunity has been published on EarnRave.",
          details
        ),
      };

    case "edited":
      return {
        subject: `Signal Updated: ${signal.pair.toUpperCase()}`,
        html: baseTemplate(
          "SIGNAL UPDATE",
          "A signal has been updated",
          "The details of an active trading signal have changed. Review the latest information below.",
          details +
            changesHtml(event.old_values, event.new_values)
        ),
      };

    case "cancelled":
      return {
        subject: `Signal Cancelled: ${signal.pair.toUpperCase()}`,
        html: baseTemplate(
          "SIGNAL CANCELLED",
          "This signal has been cancelled",
          "The following trading signal is no longer active.",
          details +
            (event.note
              ? `<p style="margin-top:18px;font-size:12px;line-height:1.6;color:#A3A3A3;"><strong style="color:#FFFFFF;">Note:</strong> ${escapeHtml(event.note)}</p>`
              : "")
        ),
      };

    case "invalidated":
      return {
        subject: `Signal Invalidated: ${signal.pair.toUpperCase()}`,
        html: baseTemplate(
          "SIGNAL INVALIDATED",
          "This signal has been invalidated",
          "This signal is no longer valid. Please review the reason below.",
          details +
            (event.note
              ? `<p style="margin-top:18px;font-size:12px;line-height:1.6;color:#A3A3A3;"><strong style="color:#FFFFFF;">Reason:</strong> ${escapeHtml(event.note)}</p>`
              : "")
        ),
      };

    case "record_result": {
      const result = `
        <div style="margin-top:20px;background-color:#090C0B;border:1px solid rgba(0,210,177,0.2);border-radius:14px;padding:18px;">
          <p style="margin:0 0 14px;font-size:11px;font-weight:600;letter-spacing:0.12em;color:#00D2B1;">
            FINAL RESULT
          </p>

          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
            <tr>
              <td style="padding:8px 0;font-size:12px;color:#A3A3A3;">Outcome</td>
              <td align="right" style="font-size:13px;font-weight:600;color:#FFFFFF;">
                ${escapeHtml(formatLabel(event.outcome || "closed"))}
              </td>
            </tr>

            <tr>
              <td style="padding:8px 0;font-size:12px;color:#A3A3A3;">Final R</td>
              <td align="right" style="font-size:13px;font-weight:600;color:#00D2B1;">
                ${event.final_r == null ? "—" : `${escapeHtml(event.final_r)}R`}
              </td>
            </tr>

            ${
              event.realised_pnl != null
                ? `
                  <tr>
                    <td style="padding:8px 0;font-size:12px;color:#A3A3A3;">Realised P&L</td>
                    <td align="right" style="font-size:13px;font-weight:600;color:#FFFFFF;">
                      ${escapeHtml(event.realised_pnl)}
                    </td>
                  </tr>
                `
                : ""
            }
          </table>

          ${
            event.result_notes
              ? `<p style="margin:14px 0 0;font-size:11px;line-height:1.6;color:#A3A3A3;">${escapeHtml(event.result_notes)}</p>`
              : ""
          }
        </div>
      `;

      return {
        subject: `Signal Closed: ${signal.pair.toUpperCase()} — ${formatLabel(event.outcome || "result")}`,
        html: baseTemplate(
          "SIGNAL CLOSED",
          "The trading signal has closed",
          "The final result has been recorded for this trading signal.",
          details + result
        ),
      };
    }

    default:
      throw new Error("Unsupported signal notification event.");
  }
}
