
import "server-only";

type ReservationEmail = {
  email: string;
  name: string;
  atelierTitle: string;
  dateLabel: string | null;
  location: string | null;
  totalPrice: number;
  depositPaid: number;
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function formatPrice(value: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(value);
}

export async function sendReservationConfirmationEmail(
  reservation: ReservationEmail
) {
  const apiKey = process.env.BREVO_API_KEY;
  const senderEmail = process.env.BREVO_SENDER_EMAIL;
  const senderName = process.env.BREVO_SENDER_NAME || "KAZART";

  // Vérification de la configuration
  if (!apiKey || !senderEmail) {
    console.error("[BREVO] Configuration manquante :", {
      apiKeyPresent: Boolean(apiKey),
      senderEmailPresent: Boolean(senderEmail),
    });

    throw new Error("Configuration Brevo manquante.");
  }

  const name = escapeHtml(reservation.name);
  const title = escapeHtml(reservation.atelierTitle);

  const date = reservation.dateLabel
    ? escapeHtml(reservation.dateLabel)
    : "À confirmer";

  const location = reservation.location
    ? escapeHtml(reservation.location)
    : "À confirmer";

  const subject = `Votre réservation KAZART est confirmée – ${reservation.atelierTitle}`;

  const htmlContent = `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${subject}</title>
</head>
<body style="margin:0;padding:0;background-color:#f7eee9;font-family:Arial,Helvetica,sans-serif;color:#32090c;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f7eee9;padding:36px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;background-color:#fffaf7;">
          <tr>
            <td style="padding:30px 34px;border-bottom:1px solid #eadbd5;">
              <div style="font-family:Georgia,serif;font-size:27px;letter-spacing:-1px;color:#32090c;">KAZART<span style="color:#a43c59;">.</span></div>
            </td>
          </tr>

          <tr>
            <td style="padding:42px 34px 24px;">
              <p style="margin:0 0 15px;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:#a43c59;">
                Réservation confirmée
              </p>
              <h1 style="margin:0;font-size:30px;line-height:1.2;font-weight:normal;color:#32090c;">
                Merci ${name} !
              </h1>
              <p style="margin:20px 0 0;font-size:15px;line-height:1.8;color:#705e5b;">
                Ton acompte a bien été reçu. Ta réservation pour cet atelier est confirmée. Nous avons hâte de te retrouver !
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding:10px 34px 30px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f7eee9;">
                <tr>
                  <td style="padding:22px;">
                    <p style="margin:0 0 9px;font-size:11px;letter-spacing:1px;text-transform:uppercase;color:#a43c59;">
                      Ton atelier
                    </p>
                    <h2 style="margin:0 0 20px;font-size:21px;line-height:1.35;font-weight:normal;color:#32090c;">
                      ${title}
                    </h2>
                    <p style="margin:0 0 10px;font-size:14px;line-height:1.6;color:#705e5b;">
                      <strong style="color:#32090c;">Date :</strong> ${date}
                    </p>
                    <p style="margin:0;font-size:14px;line-height:1.6;color:#705e5b;">
                      <strong style="color:#32090c;">Lieu :</strong> ${location}
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:0 34px 34px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="padding:12px 0;border-bottom:1px solid #eadbd5;font-size:14px;color:#705e5b;">
                    Prix total de l'atelier
                  </td>
                  <td align="right" style="padding:12px 0;border-bottom:1px solid #eadbd5;font-size:14px;color:#32090c;">
                    ${formatPrice(reservation.totalPrice)}
                  </td>
                </tr>
                <tr>
                  <td style="padding:15px 0;font-size:14px;font-weight:bold;color:#32090c;">
                    Acompte reçu
                  </td>
                  <td align="right" style="padding:15px 0;font-size:17px;font-weight:bold;color:#a43c59;">
                    ${formatPrice(reservation.depositPaid)}
                  </td>
                </tr>
              </table>

              <p style="margin:20px 0 0;font-size:13px;line-height:1.7;color:#705e5b;">
                Conserve cet e-mail : il récapitule ta réservation et le paiement de ton acompte.
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding:24px 34px;background-color:#32090c;">
              <p style="margin:0;font-family:Georgia,serif;font-size:20px;font-style:italic;color:#ee9eb5;">
                À très bientôt,
              </p>
              <p style="margin:8px 0 0;font-size:13px;color:#f7eee9;">
                L'équipe KAZART
              </p>
            </td>
          </tr>
        </table>
        <p style="margin:18px 0 0;font-size:11px;color:#9b8580;">
          KAZART · Rouen
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const textContent = [
    `Bonjour ${reservation.name},`,
    "",
    "Ton acompte a bien été reçu et ta réservation est confirmée.",
    "",
    `Atelier : ${reservation.atelierTitle}`,
    `Date : ${reservation.dateLabel || "À confirmer"}`,
    `Lieu : ${reservation.location || "À confirmer"}`,
    `Prix total : ${formatPrice(reservation.totalPrice)}`,
    `Acompte reçu : ${formatPrice(reservation.depositPaid)}`,
    "",
    "Conserve cet e-mail comme récapitulatif de ta réservation.",
    "",
    "À très bientôt,",
    "L'équipe KAZART",
  ].join("\n");

  // Diagnostic avant envoi
  console.log("[BREVO] Tentative d'envoi :", {
    recipient: reservation.email,
    sender: senderEmail,
    apiKeyPresent: Boolean(apiKey),
  });

  let response: Response;

  try {
    response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        accept: "application/json",
        "api-key": apiKey,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        sender: {
          name: senderName,
          email: senderEmail,
        },
        replyTo: {
          name: senderName,
          email: senderEmail,
        },
        to: [
          {
            email: reservation.email,
            name: reservation.name,
          },
        ],
        subject,
        htmlContent,
        textContent,
        tags: ["kazart-reservation-confirmation"],
      }),
      cache: "no-store",
    });
  } catch (error) {
    console.error("[BREVO] Erreur réseau :", error);
    throw new Error("Impossible de contacter l'API Brevo.");
  }

  const result = await response.json().catch(() => ({}));

  // Diagnostic de la réponse Brevo
  console.log("[BREVO] Réponse API :", {
    status: response.status,
    success: response.ok,
    result,
  });

  if (!response.ok) {
    throw new Error(
      `Brevo HTTP ${response.status}: ${JSON.stringify(result)}`
    );
  }

  console.log("[BREVO] Email accepté :", {
    messageId: result.messageId ?? null,
    recipient: reservation.email,
  });

  return result.messageId as string | undefined;
}
