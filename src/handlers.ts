import { FastifyReply, FastifyRequest } from "fastify";
import { eq } from "drizzle-orm";
import { User, usersInsertSchema, Todo, todosInsertSchema, usersTable, todosTable } from "./db/schema";
import { db } from "./db";

const checkUserExists = async (email: string): Promise<User | undefined> => {
    const user = await db.select().from(usersTable).where(eq(usersTable.email, email)).limit(1);
    return user[0];
}

export const addUserHandler = async (request: FastifyRequest, reply: FastifyReply
): Promise<void> => {
    try {
        const userParsed = usersInsertSchema.parse(request.body);

        if (!userParsed) {
            reply.status(400).send({ error: "Invalid user data" });
            return;
        }

        const userExists = await checkUserExists(userParsed.email);
        if (userExists) {
            reply.status(400).send({ error: "User with this email already exists" });
            return;
        }

        const result = await db.insert(usersTable).values(userParsed).returning();
        if (result.length === 0) {
            reply.status(500).send({ error: "Failed to add user" });
            return;
        }
        reply.status(201).send({ message: "User added successfully", user: result[0].id });
    } catch (err) {
        console.error("Erro no addUserHandler:", err);
        reply.status(500).send({ error: "Erro interno" });
    }
};

export const getUsersHandler = async (request: FastifyRequest, reply: FastifyReply): Promise<void> => {
    try {
        const users = await db.select().from(usersTable);

        if (users.length === 0) {
            reply.status(404).send({ error: "No users found" });
            return;
        }

        reply.send(users);
    } catch (err) {
        console.error("Erro ao obter usuários:", err);
        reply.status(500).send({ error: "Erro interno" });
    }
};

export const getUserByEmailHandler = async (request: FastifyRequest, reply: FastifyReply) => {
    try {
        const email = (request.query as { email: string }).email;
        const user = await checkUserExists(email);

        if (!user) {
            reply.status(404).send({ error: "User not found" });
            return;
        }

        reply.send(user);
    } catch (err) {
        console.error("Erro ao obter usuário por email:", err);
        reply.status(500).send({ error: "Erro interno" });
    }
};

export const addTodoHandler = async (request: FastifyRequest, reply: FastifyReply) => {
    try {
        const todoParsed = todosInsertSchema.parse(request.body);

        if (!todoParsed) {
            reply.status(400).send({ error: "Invalid todo data" });
            return;
        }

        const result = await db.insert(todosTable).values(todoParsed).returning();
        if (result.length === 0) {
            reply.status(500).send({ error: "Failed to add todo" });
            return;
        }
        reply.status(201).send({ message: "Todo added successfully", todo: result[0].id });
    } catch (err) {
        console.error("Erro no addTodoHandler:", err);
        reply.status(500).send({ error: "Erro interno" });
    }
};

export const getTodoshandler = async (request: FastifyRequest, reply: FastifyReply) => {
    try {
        const todos = await db.select().from(todosTable);

        if (todos.length === 0) {
            reply.status(404).send({ error: "No todos found" });
            return;
        }

        reply.send(todos);
    } catch (err) {
        console.error("Erro ao obter todos:", err);
        reply.status(500).send({ error: "Erro interno" });
    }
};
