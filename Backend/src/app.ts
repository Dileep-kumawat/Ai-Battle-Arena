import express from 'express';
import runGraph from "./ai/graph.ai.js"

const app = express();

app.use(express.json());

app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type');
    if (req.method === 'OPTIONS') {
        res.sendStatus(200);
        return;
    }
    next();
});

app.post('/api/chat', async (req, res) => {
    const { problem } = req.body;

    if (!problem || typeof problem !== 'string' || !problem.trim()) {
        res.status(400).json({ error: 'A non-empty "problem" string is required.' });
        return;
    }

    try {
        const result = await runGraph(problem.trim());
        res.json(result);
    } catch (err) {
        console.error('Graph error:', err);
        res.status(500).json({ error: 'Failed to process the problem.' });
    }
});

export default app;