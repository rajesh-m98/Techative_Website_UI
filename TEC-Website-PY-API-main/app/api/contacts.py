from fastapi import APIRouter, Form, HTTPException
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import os

router = APIRouter()

@router.post("/contactTeam")
async def contact_team(
    name: str = Form(""),
    email: str = Form(""),
    organization: str = Form(""),
    industry: str = Form(""),
    contactNumber: str = Form(""),
    inquiryType: str = Form(""),
    message: str = Form("")
):
    try:
        smtp_server = os.environ.get("SMTP_SERVER", "smtp.office365.com")
        smtp_port = int(os.environ.get("SMTP_PORT", 587))
        smtp_user = os.environ.get("SMTP_USER", "support@techative.in")
        smtp_pass = os.environ.get("SMTP_PASS", "Z.818863468998os")
        mail_to = os.environ.get("MAIL_TO", "karthick@techative.in")
        mail_from = os.environ.get("MAIL_FROM", "no-reply@techative.in")

        plain_text = f"""Name : {name}

Phone : {contactNumber}

Email : {email}

City : {organization}

Requirement : {message}"""

        html_body = f"""<div style="font-family: Arial, sans-serif; font-size: 15px; color: #000; line-height: 1.6;">
  <p style="margin-bottom: 16px;"><strong>Name :</strong> {name}</p>
  <p style="margin-bottom: 16px;"><strong>Phone :</strong> {contactNumber}</p>
  <p style="margin-bottom: 16px;"><strong>Email :</strong> {email}</p>
  <p style="margin-bottom: 16px;"><strong>City :</strong> {organization}</p>
  <p style="margin-bottom: 16px;"><strong>Requirement :</strong> {message}</p>
</div>"""

        msg = MIMEMultipart("alternative")
        msg["Subject"] = "Techative Enquiry"
        msg["From"] = f'"no-reply@techative.in" <{mail_from}>'
        msg["To"] = f'"Karthick S" <{mail_to}>'

        msg.attach(MIMEText(plain_text, "plain"))
        msg.attach(MIMEText(html_body, "html"))

        server = smtplib.SMTP(smtp_server, smtp_port)
        server.ehlo()
        server.starttls()
        server.ehlo()
        server.login(smtp_user, smtp_pass)
        server.sendmail(mail_from, mail_to, msg.as_string())
        server.quit()

        return {"status": True, "message": "Email sent successfully"}
    except Exception as e:
        print(f"Error sending email: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Failed to send email: {str(e)}")
