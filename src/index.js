import Fastify from 'fastify';
import routes from './routes/gateway-service.routes.js';

const fastify = Fastify({ logger: true });

// Register routes
fastify.register(routes);

const start = async () => {
  try {
    await fastify.listen({ port: 3000 });
    console.log('gateway-service running on port 3000');
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
