export async function GET() {
  return Response.json([
    { id: "notebook", name: "Блокнот", price: 450 },
    { id: "pen", name: "Ручка", price: 120 },
    { id: "planner", name: "Планер", price: 790 },
  ]);
}
