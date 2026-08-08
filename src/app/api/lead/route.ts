import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Lead = {
  name?: string;
  phone?: string;
  topic?: string;
  comment?: string;
  lang?: string;
  page?: string;
};

const clean = (value: unknown, max = 500) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export async function POST(request: Request) {
  let payload: Lead;

  try {
    payload = (await request.json()) as Lead;
  } catch {
    return NextResponse.json({ ok: false, error: "bad_json" }, { status: 400 });
  }

  const lead = {
    name: clean(payload.name, 120),
    phone: clean(payload.phone, 60),
    topic: clean(payload.topic, 120),
    comment: clean(payload.comment, 1000),
    lang: clean(payload.lang, 5),
    page: clean(payload.page, 300),
  };

  if (!lead.name || !lead.phone) {
    return NextResponse.json({ ok: false, error: "missing_fields" }, { status: 422 });
  }

  const text = [
    "🦷 Новая заявка с сайта",
    `Имя: ${lead.name}`,
    `Контакт: ${lead.phone}`,
    lead.topic ? `Направление: ${lead.topic}` : "",
    lead.comment ? `Комментарий: ${lead.comment}` : "",
    lead.lang ? `Язык: ${lead.lang}` : "",
    lead.page ? `Страница: ${lead.page}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  // Если бот не настроен — заявка просто пишется в лог сервера (Vercel → Logs).
  if (!token || !chatId) {
    console.info("[lead]", text);
    return NextResponse.json({ ok: true, delivered: false });
  }

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }),
    });

    if (!res.ok) throw new Error(`telegram ${res.status}`);
    return NextResponse.json({ ok: true, delivered: true });
  } catch (error) {
    // Заявку не теряем: пишем в лог и подтверждаем приём пользователю.
    console.error("[lead] telegram delivery failed", error);
    console.info("[lead]", text);
    return NextResponse.json({ ok: true, delivered: false });
  }
}
