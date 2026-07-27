import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(request: Request) {
  // Instanciado dentro do handler: no escopo do módulo o Resend lança se a chave
  // estiver ausente, e o `next build` avalia o módulo ao coletar os dados da rota.
  const resend = new Resend(process.env.RESEND_API_KEY);

  const feedbackContent = await request.json();

  console.log("JSON da Req", feedbackContent);

  try {
    const data = await resend.emails.send({
      from: "Porão Geek <no-reply@poraogeek.com.br>",
      to: ["contato@poraogeek.com.br"],
      bcc: ["gabrielsyze@gmail.com"],
      subject: "Feedback Porão Geek",
      html: `<strong>Novo Feedback no Porão Geek!!!</strong><br><p>${feedbackContent}</p>`,
    });

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error });
  }
}
