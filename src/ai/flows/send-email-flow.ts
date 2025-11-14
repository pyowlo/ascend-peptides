
'use server';
/**
 * @fileOverview A Genkit flow for sending a contact form email using Resend.
 *
 * - sendContactEmail - A function that handles sending the email.
 * - ContactFormInput - The input type for the sendContactEmail function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { Resend } from 'resend';
import * as dotenv from 'dotenv';

dotenv.config();

const ContactFormInputSchema = z.object({
  name: z.string().describe('The name of the person submitting the form.'),
  email: z.string().email().describe('The email address of the person.'),
  message: z.string().describe('The message content from the form.'),
});

export type ContactFormInput = z.infer<typeof ContactFormInputSchema>;

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendContactEmail(input: ContactFormInput): Promise<void> {
  return sendContactEmailFlow(input);
}

const sendContactEmailFlow = ai.defineFlow(
  {
    name: 'sendContactEmailFlow',
    inputSchema: ContactFormInputSchema,
    outputSchema: z.void(),
  },
  async (input) => {
    if (!process.env.RESEND_API_KEY) {
      console.error('RESEND_API_KEY is not set. Email will not be sent.');
      throw new Error('Server is not configured to send emails.');
    }

    try {
      await resend.emails.send({
        from: 'peptides.ascend@gmail.com', // Using user-requested 'from' address
        to: 'peptides.ascend@gmail.com',
        subject: `New Inquiry from ${input.name}`,
        reply_to: input.email, // Added for convenience
        html: `
          <div style="font-family: sans-serif; line-height: 1.6;">
            <h2>New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${input.name}</p>
            <p><strong>Email:</strong> <a href="mailto:${input.email}">${input.email}</a></p>
            <hr style="border: none; border-top: 1px solid #eee;" />
            <h3>Message:</h3>
            <p style="white-space: pre-wrap;">${input.message}</p>
          </div>
        `,
      });
    } catch (error) {
      console.error('Failed to send email via Resend:', error);
      // Re-throw the error to be caught by the calling client component
      throw new Error('Failed to send email.');
    }
  }
);
