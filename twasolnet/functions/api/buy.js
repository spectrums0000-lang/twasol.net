export async function onRequestPost(context) {
  const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzppyGYV4kOfjG2bjkgxh6lLGHBO9FDuJpFa1FcjhvslIFOLZJ1FAbkXdiSbhCsPTvL/exec";

  try {
    const body = await context.request.text();

    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: body,
    });

    const data = await response.text();

    return new Response(data, {
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Access-Control-Allow-Origin": "*",
      },
    });
  } catch (err) {
    return new Response(JSON.stringify({ success: false, message: "تعذر الاتصال بالسيرفر" }), {
      status: 500,
      headers: { "Content-Type": "application/json; charset=utf-8" },
    });
  }
}