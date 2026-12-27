// Restaurant chef: knows 3 dishes and which of them contain nuts.
const DISHES = {
  "1": { dish: "שקשוקה", nuts: false, answer: "לא, בשקשוקה שלנו אין אגוזים." },
  "2": { dish: "בקלאווה", nuts: true, answer: "כן, בבקלאווה שלנו יש אגוזים." },
  "3": { dish: "חומוס", nuts: false, answer: "לא, בחומוס שלנו אין אגוזים." },
};

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
    },
  });
}

export default {
  fetch(request) {
    const id = new URL(request.url).searchParams.get("dish");
    if (!Object.hasOwn(DISHES, id ?? "")) {
      return json({ error: "מנה לא מוכרת." }, 404);
    }
    return json(DISHES[id]);
  },
};
