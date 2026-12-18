# Fastify example

Owns Fastify transport only. createApp is injectable for tests; main.ts owns listening. openapi.ts derives documentation from the same catalog as routes. No schema duplication, sending, storage or template implementation. Defaults to localhost:5424; HOST/PORT are optional. Deployment protection belongs to the consumer.
