import 'dotenv/config';
import http from 'http';
import { router } from './routes/index.js';

const port = process.env.PORT || 3000;

const server = http.createServer((request, response) => {
    console.log(request.method, request.url);

    router(request, response);
});

server.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
