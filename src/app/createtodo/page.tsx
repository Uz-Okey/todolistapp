

import { prisma } from "@/utils/db";
import Link from "next/link";
import DeleteForm from "../deleteform/page";
import Completed from "@/completed/page";

// Fetch data from Prisma
async function getData() {
  const data = await prisma.post.findMany({
    select: {
      id: true,
      title: true,
      content: true,
      updatedAt: true,
      createdAt: true,
      completed: true,
    },
  });

  return data;
}

// Main page component
export default async function CreateTodo() {
  const data = await getData();

  return (
    <div className="space-y-6">
      {data.map((item) => (
        <div key={item.id} className="flex flex-col gap-2 border p-4 rounded shadow">
          <h1 className="text-lg font-bold">{item.title}</h1>
          <p>{item.content}</p>

          {/* Delete button */}
          <DeleteForm id={item.id} />

          {/* Completed checkbox */}
          <Completed 
            id={item.id} 
            completed={item.completed ?? false} // default to false if null
          />
        </div>
      ))}

      <Link href="/form" className="text-blue-600 underline mt-4 block">
        Create new todo
      </Link>
    </div>
  );
}
