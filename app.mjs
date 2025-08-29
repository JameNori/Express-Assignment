import express from 'express';

const app = express();
const port = 4000;
const profiles = {data: [
    {
        "name": "john",
        "age": 20
    }
]};

app.get('/profiles', (req, res) => { return res.status(200).json(profiles) });

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});