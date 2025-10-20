'use client'

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';

interface formValue {
    title: string,
    content: string
}

export default function TodoForm() {
    const router = useRouter();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<formValue>();

    async function handleSubmitForm(data: formValue) {
        try {
            const res = await fetch("/api/post", {
                method: "POST",
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            if (!res.ok) throw new Error("Failed to create post");

            reset();
            alert("Todo created successfully!");
            router.push('/createtodo'); // <-- client-side redirect
        } catch (err) {
            alert("Error creating todo");
            console.error(err);
        }
    }






    return (

        <div>
            <form onSubmit={handleSubmit(handleSubmitForm)}>
                <input {...register('title', { required: true })} placeholder="Enter title" />
                {errors.title && <p>Title is required.</p>}
                <input {...register('content', { required: true })} placeholder="Enter content" />
                {errors.content && <p>Content is required.</p>}
                <input type="submit" value="Submit" />



            </form>

            <Link href='/createtodo'>go to my todo</Link>
        </div>
    )
}
