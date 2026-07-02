# Mail Sender Project

A lightweight Node.js application for sending emails programmatically using Nodemailer.

## Features

- Email sending functionality powered by **Nodemailer**
- Support for multiple email transports
- Simple and intuitive API
- Built with Node.js
- Easy configuration for SMTP and other providers

## About Nodemailer

This project uses [Nodemailer](https://nodemailer.com/), a popular and reliable Node.js module for sending emails. Nodemailer supports:
- Multiple transports (SMTP, SendGrid, Gmail, AWS SES, etc.)
- HTML and plain text emails
- Attachments and embedded images
- Template engines integration
- Custom headers and more

## Installation

```bash
npm install
```

This will install all dependencies including Nodemailer.

## Usage

```javascript
// Example usage with Nodemailer
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail', // or your email service
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});

transporter.sendMail({
  from: 'your-email@gmail.com',
  to: 'recipient@example.com',
  subject: 'Your Subject',
  html: '<b>Your email body</b>'
}, (error, info) => {
  if (error) console.log(error);
  else console.log('Email sent:', info.response);
});
```

## Configuration

Configure your email settings using environment variables:

```env
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_SERVICE=gmail
```

Alternatively, configure directly in your code with your preferred email service credentials.

## Requirements

- Node.js
- npm (Node Package Manager)

## Dependencies

- **Nodemailer** - For email sending functionality

## License

MIT

## Contributing

Feel free to fork, modify, and submit pull requests to improve this project.
