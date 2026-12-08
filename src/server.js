import 'dotenv/config';
import http from 'http';
import { router } from './routes/index.js';

const port = process.env.PORT || 3000;

const server = http.createServer(async (request, response) => {
    console.log(request.method, request.url);

    try {
        await router(request, response);

    } catch (error) {
        console.error('Unexpected server error:', error);

        response.writeHead(500, {
            'Content-Type': 'application/json; charset=utf-8'
        });

        response.end(JSON.stringify({
            error: 'Internal server error'
        }));
    }
});

server.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
