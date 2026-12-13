
import "server-only";
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
  tls: {
    rejectUnauthorized: true,
  },
});

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function sendContactEmail(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  const name = escapeHtml(data.name);
  const email = escapeHtml(data.email);
  const subject = escapeHtml(data.subject);
  const message = escapeHtml(data.message).replace(/\n/g, "<br>");

  const html = `
  <!DOCTYPE html>
  <html lang="fr">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Nouveau message — KAZART</title>
    </head>

    <body style="margin:0;padding:0;background-color:#F7EEE9;font-family:Arial,Helvetica,sans-serif;color:#32090C;">

      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#F7EEE9;padding:36px 16px;">
        <tr>
          <td align="center">

            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:620px;background-color:#FFFFFF;">

              <!-- HEADER -->
              <tr>
                <td style="background-color:#32090C;padding:38px 40px;text-align:center;">
                  <p style="margin:0;color:#EE9EB5;font-size:11px;letter-spacing:5px;text-transform:uppercase;">
                    Association créative
                  </p>

                  <h1 style="margin:15px 0 0;color:#F7EEE9;font-size:38px;letter-spacing:7px;font-weight:600;">
                    KAZART
                  </h1>

                  <p style="margin:12px 0 0;color:#E8C9CC;font-size:12px;letter-spacing:2px;">
                    CRÉER · PARTAGER · S'EXPRIMER
                  </p>
                </td>
              </tr>

              <!-- INTRODUCTION -->
              <tr>
                <td style="padding:42px 40px 25px;">
                  <p style="margin:0 0 12px;color:#A43C59;font-size:11px;letter-spacing:2px;text-transform:uppercase;font-weight:bold;">
                    Nouveau message
                  </p>

                  <h2 style="margin:0;color:#32090C;font-size:27px;font-weight:500;line-height:1.3;">
                    Vous avez reçu<br />un nouveau message.
                  </h2>

                  <p style="margin:18px 0 0;color:#806F70;font-size:14px;line-height:1.8;">
                    Une personne vient de vous contacter depuis le formulaire du site KAZART.
                    Voici les détails de sa demande.
                  </p>
                </td>
              </tr>

              <!-- EXPEDITEUR -->
              <tr>
                <td style="padding:0 40px 25px;">
                  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#F7EEE9;">
                    <tr>
                      <td style="padding:23px 25px;">
                        <p style="margin:0 0 15px;color:#A43C59;font-size:10px;letter-spacing:2px;text-transform:uppercase;font-weight:bold;">
                          Informations de contact
                        </p>

                        <p style="margin:0 0 7px;color:#32090C;font-size:17px;font-weight:bold;">
                          ${name}
                        </p>

                        <a href="mailto:${email}" style="color:#A43C59;font-size:14px;text-decoration:none;">
                          ${email}
                        </a>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>

              <!-- SUJET -->
              <tr>
                <td style="padding:0 40px 25px;">
                  <p style="margin:0 0 9px;color:#A43C59;font-size:10px;letter-spacing:2px;text-transform:uppercase;font-weight:bold;">
                    Objet du message
                  </p>

                  <p style="margin:0;color:#32090C;font-size:16px;font-weight:bold;">
                    ${subject}
                  </p>

                  <div style="height:1px;background-color:#EADBDD;margin-top:20px;"></div>
                </td>
              </tr>

              <!-- MESSAGE -->
              <tr>
                <td style="padding:0 40px 35px;">
                  <p style="margin:0 0 15px;color:#A43C59;font-size:10px;letter-spacing:2px;text-transform:uppercase;font-weight:bold;">
                    Contenu du message
                  </p>

                  <div style="background-color:#FCF9F7;border-left:3px solid #A43C59;padding:22px 24px;color:#514244;font-size:14px;line-height:1.9;">
                    ${message}
                  </div>
                </td>
              </tr>

              <!-- BOUTON -->
              <tr>
                <td align="center" style="padding:0 40px 45px;">
                  <a
                    href="mailto:${email}?subject=${encodeURIComponent("Re: " + data.subject)}"
                    style="display:inline-block;background-color:#32090C;color:#FFFFFF;text-decoration:none;padding:16px 30px;font-size:12px;letter-spacing:1px;font-weight:bold;"
                  >
                    RÉPONDRE À CE MESSAGE
                  </a>
                </td>
              </tr>

              <!-- FOOTER -->
              <tr>
                <td style="background-color:#F7EEE9;padding:27px 30px;text-align:center;">
                  <p style="margin:0;color:#32090C;font-size:18px;letter-spacing:4px;font-weight:bold;">
                    KAZART
                  </p>

                  <p style="margin:10px 0 0;color:#806F70;font-size:11px;line-height:1.7;">
                    Créativité, partage et expression artistique.<br />
                    Rouen, France.
                  </p>

                  <p style="margin:20px 0 0;color:#B09B9B;font-size:10px;">
                    Cet e-mail a été envoyé automatiquement depuis le site kazart.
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

  const text = `
KAZART — Nouveau message reçu

Expéditeur : ${data.name}
E-mail : ${data.email}

Objet : ${data.subject}

Message :
${data.message}

Répondre à : ${data.email}
  `;

  await transporter.sendMail({
    from: `"KAZART" <${process.env.SMTP_USER}>`,
    to: process.env.CONTACT_EMAIL,
    replyTo: data.email,
    subject: `[KAZART Contact] ${data.subject}`,
    text,
    html,
  });
}
