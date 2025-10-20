import { prisma } from "@/utils/db"

export async function POST(request:Request) {
    try{
 const {title, content} = await request.json()
    if(!title || !content){
        return new Response('unable to connect', {status: 400})
    }

    const newTodo = await prisma.post.create({
        data:{
            title,
            content,
        }
    })

    return Response.json(newTodo)
    }catch(err){
        console.log(err, "unable to post the todo")
        return new Response("error", {status : 500})
    }
   
}

