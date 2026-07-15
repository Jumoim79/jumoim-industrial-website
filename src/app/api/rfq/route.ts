import { NextResponse } from "next/server";
import nodemailer from "nodemailer";


export async function POST(request: Request) {

  try {

    const body = await request.json();

    const {
      name,
      company,
      email,
      project,
      message
    } = body;


    const transporter = nodemailer.createTransport({

      host: process.env.SMTP_HOST,

      port: Number(process.env.SMTP_PORT || 587),

      secure: false,

      auth: {

        user: process.env.SMTP_USER,

        pass: process.env.SMTP_PASSWORD,

      },

    });



    await transporter.sendMail({

      from: process.env.SMTP_USER,

      to: process.env.RFQ_EMAIL,

      replyTo: email,


      subject:

        `New JUMOIM RFQ - ${project}`,



      text: `

New RFQ Inquiry


Name:
${name}


Company:
${company}


Email:
${email}


Project:
${project}


Message:
${message}


      `,


    });



    return NextResponse.json({

      success:true

    });



  } catch(error){


    console.error(error);


    return NextResponse.json(

      {
        success:false,
        error:"Mail sending failed"
      },

      {
        status:500
      }

    );


  }

}