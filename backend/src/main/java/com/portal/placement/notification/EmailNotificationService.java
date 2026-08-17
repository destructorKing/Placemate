package com.portal.placement.notification;

import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;

@Service
public class EmailNotificationService {

    private final JavaMailSender mailSender;

    public EmailNotificationService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    @Async
    public void sendDriveApplicationAlert(String recipientEmail, String studentName, String companyName, String jobTitle) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

            helper.setTo(recipientEmail);
            helper.setSubject("Application Confirmation: " + jobTitle + " at " + companyName);
            
            String htmlContent = String.format("""
                <div style="font-family: Arial, sans-serif; padding: 20px;">
                    <h2>Campus Placement Portal Notification</h2>
                    <p>Dear <strong>%s</strong>,</p>
                    <p>Your application for <strong>%s</strong> at <strong>%s</strong> has been successfully submitted!</p>
                    <p>We will keep you updated on the shortlisting status and interview round details.</p>
                    <br>
                    <p>Best regards,<br>Training & Placement Office</p>
                </div>
                """, studentName, jobTitle, companyName);

            helper.setText(htmlContent, true);
            mailSender.send(message);
        } catch (MessagingException e) {
            System.err.println("Failed to send email to " + recipientEmail + ": " + e.getMessage());
        }
    }

    @Async
    public void sendInterviewInvitation(String recipientEmail, String studentName, String companyName, String roundName, String time, String venue) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

            helper.setTo(recipientEmail);
            helper.setSubject("Interview Invitation: " + companyName + " - " + roundName);

            String htmlContent = String.format("""
                <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
                    <h2 style="color: #2563eb;">Interview Round Scheduled</h2>
                    <p>Dear <strong>%s</strong>,</p>
                    <p>You have been shortlisted for <strong>%s</strong> with <strong>%s</strong>.</p>
                    <ul>
                        <li><strong>Schedule:</strong> %s</li>
                        <li><strong>Venue/Link:</strong> %s</li>
                    </ul>
                    <p>Please arrive 15 minutes before your scheduled slot.</p>
                </div>
                """, studentName, roundName, companyName, time, venue);

            helper.setText(htmlContent, true);
            mailSender.send(message);
        } catch (MessagingException e) {
            System.err.println("Failed to send interview email to " + recipientEmail + ": " + e.getMessage());
        }
    }
}
