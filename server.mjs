#!/usr/bin/env node
/**
 * redis-api · HTTP proxy for Redis
 * Sovereign estate wrapper for Redis · Database/Cache
 * Docs: https://redis.io/docs/latest/develop/reference/
 */
import { createServer } from 'node:http';
const PORT = process.env.PORT || 4200;
createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.url === '/health') return res.end(JSON.stringify({ status: 'ok', wraps: 'Redis' }));
  res.end(JSON.stringify({ name: 'redis-api', wraps: 'Redis', docs: 'https://redis.io/docs/latest/develop/reference/' }));
}).listen(PORT, () => console.log('redis-api on', PORT));
