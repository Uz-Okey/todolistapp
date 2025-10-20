 import { prisma } from "@/utils/db";

export async function DELETE(
  _request: Request,
  { params }: { params: { id: string } }
) {
  try {
    console.log("Trying to delete ID:", params.id);

    const todo = await prisma.post.findUnique({
      where: { id: params.id },
    });

    if (!todo) {
      return Response.json({ error: "Todo not found" }, { status: 404 });
    }

    const deleted = await prisma.post.delete({
      where: { id: params.id },
    });

    return Response.json(
      { deleted },
      { status: 200 }
    );
  } catch (error) {
    console.error("Delete error:", error);
    return Response.json({ error: "Failed to delete todo" }, { status: 500 });
  }
}


export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { completed } = await request.json(); // get completed true/false from frontend

    if (completed === undefined) {
      return new Response("Missing 'completed' field", { status: 400 });
    }

    const updatedTodo = await prisma.post.update({
      where: { id: params.id },
      data: { completed }, // update the completed field
    });

    return new Response(JSON.stringify(updatedTodo), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response("Failed to update todo", { status: 500 });
  }
}
