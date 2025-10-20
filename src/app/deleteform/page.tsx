'use client'
import { useRouter } from "next/navigation"
export default function DeleteForm({ id }: { id: string }) {
const router = useRouter()
  async function handleDelete() {
    const res = await fetch(`/api/post/${id}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
    })

    if (res.ok) {
      alert('Todo deleted successfully!')
      router.push('/form')
    } else {
      alert('Failed to delete todo')
    }
  }

  return (
    <div>
      <button className="bg-red-600 text-white p-2" onClick={handleDelete}>
        Delete
      </button>
    </div>
  )
}
