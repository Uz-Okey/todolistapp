'use client'

interface CompletedProps {
    id: string
    completed: boolean
}

export default function Completed({ id, completed }: CompletedProps) {

    async function handleMark(e: React.ChangeEvent<HTMLInputElement>) {
        const res = await fetch(`/api/post/${id}`, {
            method: "PATCH",
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ completed: e.target.checked })
        })

        if (res.ok) {
            alert('Todo updated!')
            window.location.reload() // refresh page to see updated state
        } else {
            alert('Failed to update todo')
        }
    }

    return (
        <div>
            <input
                type="checkbox"
                checked={completed} // controlled checkbox
                onChange={handleMark}
            />
        </div>
    )
}
