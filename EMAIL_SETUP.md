# Email Setup Guide

This guide will help you set up email functionality for your contact form using EmailJS.

## Step 1: Create EmailJS Account

1. Go to [https://www.emailjs.com](https://www.emailjs.com)
2. Sign up for a free account
3. Verify your email address

## Step 2: Add Email Service

1. Go to **Email Services** in your EmailJS dashboard
2. Click **Add New Service**
3. Select **Gmail** (or your preferred email provider)
4. Click **Connect Account** and authorize your Gmail account (felixoforicl37@gmail.com)
5. Note down your **Service ID** (e.g., `service_abc123`)

## Step 3: Create Email Template

1. Go to **Email Templates** in your dashboard
2. Click **Create New Template**
3. Set up your template like this:

```
Subject: {{subject}}

From: {{from_name}}
Email: {{from_email}}

Message:
{{message}}
```

4. In the template settings:
   - **To Email**: Use `{{to_email}}` or directly enter `felixoforicl37@gmail.com`
   - **From Name**: `Portfolio Contact Form`
   - **Reply To**: `{{from_email}}`

5. Click **Save** and note down your **Template ID** (e.g., `template_xyz789`)

## Step 4: Get Public Key

1. Go to **Account** → **General**
2. Find your **Public Key** (e.g., `user_abc123xyz`)

## Step 5: Configure Environment Variables

1. In your project root, create a file named `.env`:

```bash
REACT_APP_EMAILJS_SERVICE_ID=your_service_id_here
REACT_APP_EMAILJS_TEMPLATE_ID=your_template_id_here
REACT_APP_EMAILJS_PUBLIC_KEY=your_public_key_here
```

2. Replace the placeholder values with your actual IDs from EmailJS

3. **Important**: Make sure `.env` is in your `.gitignore` file (it already should be)

## Step 6: Restart Development Server

```bash
npm start
```

## Testing

1. Go to your contact form
2. Fill out all fields
3. Click "Send Message"
4. Check your email (felixoforicl37@gmail.com) for the message

## Troubleshooting

### Email not sending?

- Check browser console for errors
- Verify all environment variables are set correctly
- Make sure you restarted the dev server after creating `.env`
- Check EmailJS dashboard for quota limits (free tier: 200 emails/month)

### Still not working?

- Test your template directly in EmailJS dashboard
- Make sure your Gmail account is properly connected
- Check spam folder for test emails

## Free Tier Limits

- 200 emails per month
- 2 email templates
- 1 email service

For more emails, upgrade to a paid plan at [emailjs.com/pricing](https://www.emailjs.com/pricing)

## Alternative: Formspree

If you prefer, you can use [Formspree](https://formspree.io/) instead:

1. Sign up at formspree.io
2. Create a form with your email
3. Replace the EmailJS code with Formspree's endpoint

## Security Note

Never commit your `.env` file to version control. The `.gitignore` file already includes it, but always double-check before pushing to GitHub.
