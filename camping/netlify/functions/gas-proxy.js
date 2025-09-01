export async function handler(event) {
  const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxef9bCBsaeL87q2njKQA1Sd6OXyAQqoluvMk_2V06HuiPCrAwwpuKIFnZOtHQv_sey/exec";
  const init = { method: event.httpMethod, headers: { "Content-Type": "application/json" } };
  if (event.httpMethod === "POST") init.body = event.body;
  const r = await fetch(SCRIPT_URL, init);
  const text = await r.text();
  return { statusCode: r.status, headers: { "Access-Control-Allow-Origin": "*", "Content-Type": "application/json" }, body: text };
}