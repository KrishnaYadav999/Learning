const assignmentEmailTemplate = ({
  fullName,
  assignedBy,
  email,
  resetUrl,
  isNewUser = true,
}) => {
  const subject = "You have been assigned an assessment";

  const text = `
Hello ${fullName},

You have been assigned an assessment.

Assigned by: ${assignedBy}
Email: ${email}

${
  isNewUser
    ? `Please set your password using the link below:
${resetUrl}

This link will expire in 10 minutes.`
    : `Please log in to your account to start the assessment.`
}

If you were not expecting this email, you can safely ignore it.
`;

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>Assessment Assigned</title>
</head>
<body style="font-family: Arial, sans-serif; background:#f5f7fa; padding:20px;">
  <table width="100%" cellpadding="0" cellspacing="0">
    <tr>
      <td align="center">
        <table width="600" style="background:#ffffff; padding:24px; border-radius:8px;">
          <tr>
            <td>
              <h2 style="color:#333;">Hello ${fullName},</h2>

              <p style="color:#555; font-size:14px;">
                You have been assigned a new assessment.
              </p>

              <p style="color:#555; font-size:14px;">
                <strong>Assigned by:</strong> ${assignedBy}<br/>
                <strong>Email:</strong> ${email}
              </p>

              ${
                isNewUser
                  ? `
                  <p style="color:#555; font-size:14px;">
                    Please set your password using the button below:
                  </p>

                  <p style="text-align:center; margin:30px 0;">
                    <a href="${resetUrl}" 
                       style="background:#4f46e5; color:#ffffff; padding:12px 20px;
                              text-decoration:none; border-radius:6px; font-weight:bold;">
                      Set Password
                    </a>
                  </p>

                  <p style="color:#777; font-size:12px;">
                    This link will expire in 10 minutes.
                  </p>
                  `
                  : `
                  <p style="color:#555; font-size:14px;">
                    Please log in to your account to start the assessment.
                  </p>
                  `
              }

              <hr style="border:none; border-top:1px solid #eaeaea; margin:24px 0;" />

              <p style="color:#999; font-size:12px;">
                If you were not expecting this email, you can safely ignore it.
              </p>
            </td>
          </tr>
        </table>

        <p style="color:#aaa; font-size:12px; margin-top:16px;">
          © ${new Date().getFullYear()} Support Team
        </p>
      </td>
    </tr>
  </table>
</body>
</html>
`;

  return { subject, text, html };
};

export default assignmentEmailTemplate;
