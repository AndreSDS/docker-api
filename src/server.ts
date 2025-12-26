import fastify from 'fastify';
import { addTodoHandler, addUserHandler, getTodoshandler, getUserByEmailHandler, getUsersHandler } from './handlers';

const app = fastify({ logger: true });


app.post('/users', addUserHandler);
app.get('/users', getUsersHandler);
app.get('/users/email', getUserByEmailHandler);
app.get('/todos', getTodoshandler);
app.post('/todos', addTodoHandler);

const start = async (port: number) => {
    try {
        await app.register(import('@fastify/swagger'), {
            openapi: {
                info: {
                    title: 'Minha API',
                    description: 'Documentação da API gerada automaticamente',
                    version: '1.0.0',
                },
            },
            exposeRoute: true,
            routePrefix: '/docs/json', // endpoint para o JSON OpenAPI
        });

        await app.register(import('@fastify/swagger-ui'), {
            routePrefix: '/docs',
            uiConfig: {
                docExpansion: 'full',
                deepLinking: false,
            },
            staticCSP: true,
            transformSpecification: (swaggerObject, request, reply) => {
                return swaggerObject;
            },
            transformSpecificationClone: true,
        });

        await app.listen({ port, host: '0.0.0.0' });
        console.log(`Server is running on port ${port}`);
    } catch (err) {
        app.log.error(err);
        process.exit(1);
    }
}

start(3000);
// Agora, acesse /docs/json para obter o OpenAPI JSON e use no Scalar