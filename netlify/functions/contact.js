// Netlify Function for handling contact form submissions
// This function will process form data and can send emails or store in a database

exports.handler = async (event, context) => {
    // Only allow POST requests
    if (event.httpMethod !== 'POST') {
        return {
            statusCode: 405,
            headers: {
                'Allow': 'POST',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ error: 'Method Not Allowed' }),
        };
    }

    try {
        // Parse the form data
        const data = JSON.parse(event.body);
        const { name, email, message } = data;

        // Basic validation
        if (!name || !email || !message) {
            return {
                statusCode: 400,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ 
                    error: 'Missing required fields',
                    required: ['name', 'email', 'message']
                }),
            };
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return {
                statusCode: 400,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ 
                    error: 'Invalid email format'
                }),
            };
        }

        // Here you can add your email sending logic
        // For example, using SendGrid, Mailgun, or other services
        
        console.log('Contact form submission:', {
            name,
            email,
            message,
            timestamp: new Date().toISOString(),
            ip: event.headers['x-forwarded-for'] || event.headers['x-real-ip'],
            userAgent: event.headers['user-agent']
        });

        // Example: Send email using a service (uncomment and configure as needed)
        /*
        const sgMail = require('@sendgrid/mail');
        sgMail.setApiKey(process.env.SENDGRID_API_KEY);

        const msg = {
            to: 'victor@example.com',
            from: 'noreply@victorgarza.dev',
            subject: `New Contact Form Submission from ${name}`,
            text: `
                Name: ${name}
                Email: ${email}
                Message: ${message}
                
                Submitted at: ${new Date().toISOString()}
            `,
            html: `
                <h2>New Contact Form Submission</h2>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Message:</strong></p>
                <p>${message.replace(/\n/g, '<br>')}</p>
                <p><em>Submitted at: ${new Date().toISOString()}</em></p>
            `,
        };

        await sgMail.send(msg);
        */

        // Return success response
        return {
            statusCode: 200,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Headers': 'Content-Type',
            },
            body: JSON.stringify({ 
                success: true,
                message: 'Thank you! Your message has been sent successfully.',
                id: `contact_${Date.now()}`
            }),
        };

    } catch (error) {
        console.error('Contact form error:', error);
        
        return {
            statusCode: 500,
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ 
                error: 'Internal server error',
                message: 'Sorry, something went wrong. Please try again later.'
            }),
        };
    }
};
