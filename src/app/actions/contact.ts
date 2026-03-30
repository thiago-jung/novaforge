"use server";

import { z } from "zod";

const ContactSchema = z.object({
  nome: z.string().min(2, "Nome obrigatório (mín. 2 caracteres)"),
  empresa: z.string().min(1, "Empresa obrigatória"),
  email: z.string().email("E-mail inválido"),
  material: z.string().min(1, "Especifique o material"),
  quantidade: z.coerce.number().int().positive("Quantidade deve ser positiva"),
  prazo: z.string().min(1, "Prazo obrigatório"),
  arquivo: z.string().optional(),
});

export type ContactFormData = z.infer<typeof ContactSchema>;

export type ContactResult =
  | { status: "success"; messageId: string }
  | { status: "error"; message: string; fields?: Partial<Record<keyof ContactFormData, string>> };

export async function submitContact(
  formData: ContactFormData
): Promise<ContactResult> {
  const RESEND_API_KEY = process.env.RESEND_API_KEY;
  const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL;

  if (!RESEND_API_KEY) {
    console.error("[contact] RESEND_API_KEY não definida");
    return { status: "error", message: "Serviço de envio não configurado." };
  }

  if (!CONTACT_TO_EMAIL) {
    console.error("[contact] CONTACT_TO_EMAIL não definida");
    return { status: "error", message: "Destino de e-mail não configurado." };
  }

  const parsed = ContactSchema.safeParse(formData);

  if (!parsed.success) {
    const fields: Partial<Record<keyof ContactFormData, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof ContactFormData;
      if (!fields[key]) fields[key] = issue.message;
    }
    return { status: "error", message: "Dados inválidos.", fields };
  }

  const data = parsed.data;

  const html = `
    <table style="font-family:monospace;font-size:13px;border-collapse:collapse;width:100%">
      <tr><td style="padding:4px 8px;color:#888">NOME</td><td style="padding:4px 8px">${data.nome}</td></tr>
      <tr><td style="padding:4px 8px;color:#888">EMPRESA</td><td style="padding:4px 8px">${data.empresa}</td></tr>
      <tr><td style="padding:4px 8px;color:#888">E-MAIL</td><td style="padding:4px 8px">${data.email}</td></tr>
      <tr><td style="padding:4px 8px;color:#888">MATERIAL</td><td style="padding:4px 8px">${data.material}</td></tr>
      <tr><td style="padding:4px 8px;color:#888">QUANTIDADE</td><td style="padding:4px 8px">${data.quantidade} unid.</td></tr>
      <tr><td style="padding:4px 8px;color:#888">PRAZO</td><td style="padding:4px 8px">${data.prazo}</td></tr>
      ${data.arquivo ? `<tr><td style="padding:4px 8px;color:#888">ARQUIVO</td><td style="padding:4px 8px">${data.arquivo}</td></tr>` : ""}
    </table>
  `;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "NovaForge Mission Control <contato@novaforge.industries>",
        to: [CONTACT_TO_EMAIL],
        reply_to: data.email,
        subject: `[RFQ] ${data.empresa} — ${data.material} × ${data.quantidade}`,
        html,
      }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      console.error("[contact] Resend error", err);
      return { status: "error", message: "Falha ao enviar. Tente novamente." };
    }

    const json = (await res.json()) as { id?: string };
    return { status: "success", messageId: json.id ?? "ok" };
  } catch (err) {
    console.error("[contact] fetch error", err);
    return { status: "error", message: "Erro de rede. Tente novamente." };
  }
}
