const Contact = require('../models/Contact');
const nodemailer = require('nodemailer');

exports.submitContact = async (req, res) => {
    try {
        const { name, email, message } = req.body;

        // Basic validation
        if (!name || !email || !message) {
            return res.status(400).json({ success: false, error: 'Please provide all required fields.' });
        }

        // 1. Save to Database
        const newContact = await Contact.create({
            name,
            email,
            message
        });

        // 2. Send Email via Nodemailer
        try {
            const transporter = nodemailer.createTransport({
                service: 'gmail',
                auth: {
                    user: process.env.EMAIL_USER,
                    pass: process.env.EMAIL_PASS
                }
            });

            const mailOptions = {
                from: process.env.EMAIL_USER,
                to: process.env.EMAIL_USER, // Send email to yourself (admin inbox)
                replyTo: email,             // Set reply-to to the sender's email
                subject: `✨ New Portfolio Website Message from ${name}`,
                html: `
                    <div style="font-family: sans-serif; p-4; max-width: 600px; margin: 0 auto; background: #fff; border: 1px solid #e5e7eb; border-radius: 8px;">
                        <h2 style="color: #4f46e5;">New Contact Message</h2>
                        <p style="color: #4b5563;">You received a new message from your portfolio contact form:</p>
                        
                        <div style="background: #f9fafb; padding: 15px; border-radius: 6px; margin: 20px 0;">
                            <p style="margin: 5px 0;"><strong>Name:</strong> ${name}</p>
                            <p style="margin: 5px 0;"><strong>Email:</strong> ${email}</p>
                        </div>
                        
                        <p style="color: #374151; font-weight: bold; margin-bottom: 5px;">Message:</p>
                        <div style="background: #f3f4f6; border-left: 4px solid #8b5cf6; padding: 15px; border-radius: 4px; white-space: pre-wrap; color: #1f2937;">
${message.replace(/\n/g, '<br>')}
                        </div>
                        
                        <p style="font-size: 12px; color: #9ca3af; margin-top: 30px;">This email was sent automatically from your portfolio website.</p>
                    </div>
                `
            };

            await transporter.sendMail(mailOptions);
            console.log('Notification email successfully dispatched.');
        } catch (emailError) {
            console.error('Error sending email. Please check your EMAIL_PASS and EMAIL_USER:', emailError);
            // Ensure the user still gets a success response even if the email notification fails, 
            // since their data is safely locked in MongoDB.
        }

        res.status(201).json({
            success: true,
            data: newContact,
            message: 'Message received successfully!'
        });
    } catch (error) {
        console.error('Error in submitContact:', error);
        res.status(500).json({
            success: false,
            error: error.message || 'Server Error'
        });
    }
};
