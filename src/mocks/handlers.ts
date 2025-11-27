import {http, HttpResponse} from "msw";
const users = [
    {id: 1, name: "Sara"},
    {id: 2, name: "Yahya"},
];

/*

const todos = [
    {id: 1, title: "Köpa mjölk"},
];

*/

export const handlers = [
    http.get("/api/users", () => {
        return HttpResponse.json(users, {status: 200})
    })
] 



/*
http.post("/api/todos", async ({request}) => {
    const body = (await request.json()) as {title?: string};
    
    if (!body.title || body.title.trim() === "") {
        return HttpResponse.json(
            {"message": "Titel krävs"},
            {status: 400}
    )
    }



    const newTodo = {
        id: todos.length + 1,
        title: body.title,
    }


    todos.push(newTodo)



    return HttpResponse.json(newTodo, {status: 201})


})

*/