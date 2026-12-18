package com.roro.placement.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private static final Logger log = LoggerFactory.getLogger(EmailService.class);

    private final JavaMailSender mailSender;

    @Value("${app.mail.enabled:false}")
    private boolean mailEnabled;

    @Value("${app.mail.from:no-reply@roro-placement.dev}")
    private String fromAddress;

    @Value("${app.frontend-url:http://localhost:8080}")
    private String frontendUrl;

    public EmailService(ObjectProvider<JavaMailSender> mailSenderProvider) {
        this.mailSender = mailSenderProvider.getIfAvailable();
    }

    public void sendVerificationEmail(String toEmail, String fullName, String token) {
        String verifyLink = frontendUrl + "/index.html?verifyToken=" + token;
        String subject = "Verify your RoRo Placement account";
        String body = "Hi " + fullName + ",\n\nPlease verify your email by clicking the link below:\n"
                + verifyLink + "\n\nThis link expires in 24 hours.\n";

        dispatch(toEmail, subject, body);
    }

    public void sendPasswordResetEmail(String toEmail, String fullName, String token) {
        String resetLink = frontendUrl + "/forgot-password.html?token=" + token;
        String subject = "Reset your RoRo Placement password";
        String body = "Hi " + fullName + ",\n\nUse the link below to reset your password:\n"
                + resetLink + "\n\nThis link expires in 30 minutes and can only be used once.\n";

        dispatch(toEmail, subject, body);
    }

    private void dispatch(String to, String subject, String body) {
        if (mailEnabled && mailSender != null) {
            try {
                SimpleMailMessage msg = new SimpleMailMessage();
                msg.setFrom(fromAddress);
                msg.setTo(to);
                msg.setSubject(subject);
                msg.setText(body);
                mailSender.send(msg);
                return;
            } catch (Exception ex) {
                log.warn("SMTP send failed for {}: {}", to, ex.getMessage());
            }
        }
        log.info("[DEV EMAIL DISPATCH] To: {} | Subject: {}\n{}", to, subject, body);
    }
}
