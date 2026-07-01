import nodemailer from 'nodemailer';
// ttel bwbn yxxg gefa  
import http from 'http'
import URL from 'url'
import { error } from 'console';
const PORT = 3000;

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "bhutaniraunak@gmail.com",
        pass: 'ttelbwbnyxxggefa ', // The 16-character App Password
    },
});

function handleIncomingData(req) {
    return new Promise((resolve, reject) => {
        let body = '';
        req.on('data', (chunk) => body += chunk.toString()); // if we encounter some data 
        req.on('end', () => {
            try {
                resolve(JSON.parse(body));
            }
            catch (error) {
                reject(error);
            }
        });
    });
}

const server = http.createServer(async (req, res) => {

    const { method, url } = req;
    const { pathname } = URL.parse(url);

    if (method === 'POST' && pathname === '/send-email') {

        let { to = '', subject = '', text = '', html } = await handleIncomingData(req);
        html = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <title>Email Response</title>
    <style>
        /* Global resets for clients like Outlook and Gmail */
        body, table, td, a {
            text-size-adjust: 100%;
            -webkit-text-size-adjust: 100%;
            -ms-text-size-adjust: 100%;
        }
        table, td {
            mso-table-lspace: 0pt;
            mso-table-rspace: 0pt;
            border-collapse: collapse !important;
        }
        body {
            height: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            width: 100% !important;
            background-color: #f4f6f8;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
        }
        img {
            border: 0;
            line-height: 100%;
            outline: none;
            text-decoration: none;
            height: auto;
        }
        
        /* Mobile responsive overrides */
        @media screen and (max-width: 600px) {
            .wrapper {
                width: 100% !important;
                padding: 10px !important;
            }
            .container {
                width: 100% !important;
            }
            .content-padding {
                padding: 20px !important;
            }
            .button {
                width: 100% !important;
                display: block !important;
                text-align: center !important;
            }
        }
    </style>
</head>
<body>

    <!-- Hidden Preheader Text for Inbox Preview -->
    <div style="display: none; max-height: 0px; overflow: hidden;">
        Thank you for reaching out. Here is the information you requested regarding your recent inquiry.
    </div>

    <!-- Main Outer Wrapper Table -->
    <table border="0" cellpadding="0" cellspacing="0" width="100%" class="wrapper" style="background-color: #f4f6f8; padding: 30px 0;">
        <tr>
            <td align="center">
                
                <!-- Email Inner Container -->
                <table border="0" cellpadding="0" cellspacing="0" width="600" class="container" style="background-color: #ffffff; border-radius: 8px; border: 1px solid #e1e4e8; box-shadow: 0 4px 6px rgba(0,0,0,0.02);">
                    
                    <!-- Header Section -->
                    <tr>
                        <td align="left" style="background-color: #0052cc; padding: 32px; border-top-left-radius: 7px; border-top-right-radius: 7px;">
                            <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 600; line-height: 30px;">
                                Business Support
                            </h1>
                        </td>
                    </tr>
                    
                    <!-- Email Body / Content Section -->
                    <tr>
                        <td class="content-padding" style="padding: 40px; color: #333333; font-size: 16px; line-height: 26px;">
                            
                            <p style="margin-top: 0; margin-bottom: 20px; font-weight: 500;">Hello Client,</p>
                            
                            <p style="margin-top: 0; margin-bottom: 20px;">
                                Thank you for getting in touch with us. We have successfully processed your recent request, and our technical team has updated your dashboard status accordingly. 
                            </p>
                            
                            <p style="margin-top: 0; margin-bottom: 30px;">
                                You can view the live progress, track milestones, and update your account details directly through your personalized user profile portal linked below.
                            </p>
                            
                            <!-- Call to Action Button Section -->
                            <table border="0" cellpadding="0" cellspacing="0" style="margin-bottom: 35px;">
                                <tr>
                                    <td align="center" style="border-radius: 6px; background-color: #0052cc;">
                                        <a href="https://example.com" target="_blank" class="button" style="display: inline-block; padding: 14px 28px; font-size: 16px; font-weight: 600; color: #ffffff; text-decoration: none; border-radius: 6px; background-color: #0052cc; border: 1px solid #0052cc;">
                                            Access Your Dashboard
                                        </a>
                                    </td>
                                </tr>
                            </table>
                            
                            <p style="margin-top: 0; margin-bottom: 20px;">
                                If you require immediate technical changes or have additional questions, simply reply directly to this message. Our staff is available around the clock.
                            </p>
                            
                            <!-- Signature Section -->
                            <p style="margin-top: 40px; margin-bottom: 0; color: #666666;">
                                Best regards,<br>
                                <strong style="color: #333333;">The Customer Success Team</strong><br>
                                Global Solutions Enterprise
                            </p>
                            
                        </td>
                    </tr>
                    
                    <!-- Footer Section -->
                    <tr>
                        <td class="content-padding" style="padding: 30px 40px; background-color: #fafbfc; border-top: 1px solid #e1e4e8; border-bottom-left-radius: 7px; border-bottom-right-radius: 7px; text-align: center; color: #777777; font-size: 12px; line-height: 18px;">
                            <p style="margin-top: 0; margin-bottom: 10px;">
                                You received this email because you initiated a service inquiry with our enterprise.
                            </p>
                            <p style="margin-top: 0; margin-bottom: 0;">
                                &copy; 2026 Global Solutions Enterprise, 123 Business Rd, Suite 100, Innovation City. <br>
                                <a href="https://example.com" style="color: #0052cc; text-decoration: underline;">Unsubscribe</a> | <a href="https://example.com" style="color: #0052cc; text-decoration: underline;">Privacy Policy</a>
                            </p>
                        </td>
                    </tr>
                    
                </table><!-- /container -->
                
            </td>
        </tr>
    </table><!-- /wrapper -->

</body>
</html>
`
        const mailOptions = {
            from: 'bhutaniraunak@gmail.com',
            to,
            subject,
            text,
            html
        };

        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                res.statusCode = 400;
                res.end({
                    message: 'Email Failed',
                    error
                })
            }
            else {
                res.statusCode = 200;
                res.end('Email was sent SUCCESSFULLY');
            }
        });
        return;
    }
    // in all other cases:
    res.statusCode = 404;
    res.end('Not Found!')

}).listen(PORT, () => {
    console.log(`Server running on PORT ${PORT}`);
});