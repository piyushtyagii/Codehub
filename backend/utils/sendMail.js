import dotenv from 'dotenv';
dotenv.config();
import nodemailer from 'nodemailer'
import ejs from 'ejs'
import path from 'path'
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const sendMail = async({email,subject,template,data})=>{
    const transporter = nodemailer.createTransport({
        host:process.env.SMTP_HOST,
        port:process.env.PORT || 587,
        service:process.env.SMTP_SERVICE,
        auth:{
            user:process.env.SMTP_MAIL,
            pass:process.env.SMTP_PASSWORD,
        },
        tls: {
    rejectUnauthorized: false, 
  },
    });

    //get the path to email template file
    const templatePath = path.join(__dirname,'../mails',template);

    //render the email template with ejs
    const html = await ejs.renderFile(templatePath,data);
    const mailOptions = {
        from:process.env.SMTP_MAIL,
        to:email,
        subject,
        html
    };

    await transporter.sendMail(mailOptions);
}

export default sendMail;