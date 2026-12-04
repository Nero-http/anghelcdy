import { Resend } from "resend";
import {
    RESEND_API_KEY,
    CONTACT_TO_EMAIL,
    RESEND_FROM_EMAIL,
} from "astro:env/server";

export const prerender = false;

function escapeHtml(value) {
    return value.replace(/[&<>"']/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
    })[character]);
}

function createEmailHtml({ name, email, message, submittedAt }) {
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br>");
    const replyUrl = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent("Re: Your message to Anghel Dy")}`;

    return `<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="color-scheme" content="light">
    <meta name="supported-color-schemes" content="light">
    <title>New portfolio message from ${safeName}</title>
    <style>
        @media only screen and (max-width: 600px) {
            .email-shell { width: 100% !important; }
            .email-gutter { padding-left: 22px !important; padding-right: 22px !important; }
            .email-title { font-size: 27px !important; }
        }
    </style>
</head>
<body style="margin:0; padding:0; background-color:#ffffff; color:#171717; font-family:Arial, Helvetica, sans-serif;">
    <div style="display:none; max-height:0; overflow:hidden; opacity:0; color:transparent;">A new message from ${safeName} via your portfolio contact form.</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#ffffff;">
        <tr>
            <td align="center" style="padding:32px 12px;">
                <table role="presentation" class="email-shell" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%; max-width:600px; border:3px solid #171717; background-color:#ffffff;">
                    <tr>
                        <td class="email-gutter" style="padding:30px 38px 26px; background-color:#171717;">
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                                <tr>
                                    <td width="52" valign="middle">
                                        <table role="presentation" width="44" height="44" cellpadding="0" cellspacing="0" border="0" style="width:44px; height:44px; background-color:#eaff00;">
                                            <tr><td align="center" valign="middle" style="color:#171717; font-family:Arial, Helvetica, sans-serif; font-size:31px; font-weight:900; line-height:44px;">A</td></tr>
                                        </table>
                                    </td>
                                    <td valign="middle" style="padding-left:12px; color:#f4f0e8; font-size:14px; font-weight:900; letter-spacing:1.6px; text-transform:uppercase;">ANGHEL DY<br><span style="color:#eaff00; font-size:10px; letter-spacing:1.4px;">PORTFOLIO CONTACT</span></td>
                                    <td align="right" valign="middle" style="color:#eaff00; font-size:11px; font-weight:700; letter-spacing:1px; text-transform:uppercase;">NEW MESSAGE&nbsp; ↘</td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    <tr><td height="4" style="height:4px; background-color:#eaff00; font-size:0; line-height:0;">&nbsp;</td></tr>
                    <tr>
                        <td class="email-gutter" style="padding:34px 38px 8px;">
                            <p style="margin:0 0 11px; color:#171717; font-size:11px; font-weight:800; letter-spacing:1.5px; text-transform:uppercase;">01 / INCOMING</p>
                            <h1 class="email-title" style="margin:0; color:#171717; font-size:34px; font-weight:900; line-height:1.05; letter-spacing:-1px;">A NEW IDEA<br>JUST LANDED.</h1>
                        </td>
                    </tr>
                    <tr>
                        <td class="email-gutter" style="padding:24px 38px 0;">
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:2px solid #171717; border-bottom:2px solid #171717;">
                                <tr>
                                    <td style="padding:17px 0; border-bottom:1px solid #171717;">
                                        <p style="margin:0 0 5px; color:#55534d; font-size:10px; font-weight:800; letter-spacing:1.4px; text-transform:uppercase;">FROM</p>
                                        <p style="margin:0; color:#171717; font-size:17px; font-weight:800;">${safeName}</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="padding:15px 0; border-bottom:1px solid #171717;">
                                        <p style="margin:0 0 5px; color:#55534d; font-size:10px; font-weight:800; letter-spacing:1.4px; text-transform:uppercase;">EMAIL</p>
                                        <p style="margin:0; font-size:14px; font-weight:700;"><a href="mailto:${encodeURIComponent(email)}" style="color:#171717; text-decoration:underline; text-decoration-thickness:2px;">${safeEmail}</a></p>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="padding:15px 0;">
                                        <p style="margin:0 0 5px; color:#55534d; font-size:10px; font-weight:800; letter-spacing:1.4px; text-transform:uppercase;">RECEIVED</p>
                                        <p style="margin:0; color:#171717; font-size:14px; font-weight:700;">${submittedAt}</p>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    <tr>
                        <td class="email-gutter" style="padding:28px 38px 0;">
                            <p style="margin:0 0 11px; color:#171717; font-size:11px; font-weight:800; letter-spacing:1.5px; text-transform:uppercase;">02 / THEIR MESSAGE</p>
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#eaff00; border:2px solid #171717;">
                                <tr><td style="padding:20px 21px; color:#171717; font-size:16px; font-weight:600; line-height:1.65; overflow-wrap:anywhere;">${safeMessage}</td></tr>
                            </table>
                        </td>
                    </tr>
                    <tr>
                        <td class="email-gutter" align="left" style="padding:28px 38px 34px;">
                            <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                                <tr><td align="center" bgcolor="#171717" style="border:2px solid #171717;"><a href="${replyUrl}" style="display:inline-block; padding:14px 22px; color:#eaff00; font-size:13px; font-weight:900; letter-spacing:1px; text-decoration:none; text-transform:uppercase;">REPLY TO ${safeName} &nbsp; ↗</a></td></tr>
                            </table>
                            <p style="margin:12px 0 0; color:#55534d; font-size:11px; line-height:1.5;">Replies go directly to ${safeEmail}.</p>
                        </td>
                    </tr>
                    <tr>
                        <td class="email-gutter" style="padding:19px 38px; background-color:#171717;">
                            <p style="margin:0; color:#f4f0e8; font-size:12px; font-weight:800; letter-spacing:1px; text-transform:uppercase;">ANGHEL DY <span style="color:#eaff00;">/</span> WEB DEVELOPER &amp; SOFTWARE ENGINEER</p>
                            <p style="margin:7px 0 0; color:#aaa69b; font-size:11px; line-height:1.5;">Built with intent. Designed to stand out.</p>
                        </td>
                    </tr>
                </table>
                <p style="margin:15px 0 0; color:#77736a; font-size:10px; line-height:1.5;">Sent securely from your portfolio contact form.</p>
            </td>
        </tr>
    </table>
</body>
</html>`;
}

export async function POST({ request, redirect }) {
    const formData = await request.formData();

    if (formData.get("website")) {
        return redirect("/thanks", 303);
    }

    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const emailLooksValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (
        !name ||
        !emailLooksValid ||
        !message ||
        name.length > 100 ||
        message.length > 2000
    ) {
        return redirect("/error", 303);
    }

    if (!RESEND_API_KEY || !CONTACT_TO_EMAIL) {
        console.error("Missing RESEND_API_KEY or CONTACT_TO_EMAIL");
        return redirect("/error", 303);
    }

    const resend = new Resend(RESEND_API_KEY);
    const submittedAt = `${new Date().toLocaleString("en-US", {
        dateStyle: "long",
        timeStyle: "short",
        timeZone: "UTC",
    })} UTC`;
    const { error } = await resend.emails.send({
        from: RESEND_FROM_EMAIL || "Anghel Dy <onboarding@resend.dev>",
        to: CONTACT_TO_EMAIL,
        replyTo: email,
        subject: `New portfolio message from ${name}`,
        text: `NEW PORTFOLIO MESSAGE\n\nFrom: ${name}\nEmail: ${email}\nReceived: ${submittedAt}\n\nMessage:\n${message}\n\nReply directly to this email to respond to ${name}.\n\nAnghel Dy | Web Developer / Software Engineer`,
        html: createEmailHtml({ name, email, message, submittedAt }),
    });

    if (error) {
        console.error(error);
        return redirect("/error", 303);
    }

    return redirect("/thanks", 303);
}