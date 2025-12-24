import { Resend } from 'resend';

export class EmailService {
    private resend: Resend;

    constructor() {
        this.resend = new Resend(process.env.RESEND_API_KEY);
    }

    async sendWelcomeEmail(to: string, name: string) {
        if (!process.env.RESEND_API_KEY) {
            console.warn('RESEND_API_KEY not found, skipping email');
            return;
        }

        try {
            await this.resend.emails.send({
                from: 'ApniSec <onboarding@resend.dev>', // Use resend.dev for testing if no domain
                to,
                subject: 'Welcome to ApniSec!',
                html: `<p>Hi ${name}, welcome to the team! We are glad to have you.</p>`,
            });
        } catch (error) {
            console.error('Failed to send email:', error);
        }
    }

    // Generic send method for other notifications
    async sendNotification(to: string, subject: string, html: string) {
        if (!process.env.RESEND_API_KEY) return;
        try {
            await this.resend.emails.send({
                from: 'ApniSec <notifications@resend.dev>',
                to,
                subject,
                html,
            });
        } catch (error) {
            console.error('Failed to send email:', error);
        }
    }
}

export const emailService = new EmailService();
