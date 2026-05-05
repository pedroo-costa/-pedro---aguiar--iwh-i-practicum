require('dotenv').config();
const express = require('express');
const axios = require('axios');
const app = express();

app.set('view engine', 'pug');
app.use(express.static(__dirname + '/public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const PRIVATE_APP_ACCESS = process.env.ACCESS_TOKEN;
const OBJECT_TYPE = '2-61991202';
const HUBSPOT_API = 'https://api.hubapi.com';

app.get('/', async (req, res) => {
    const url = `${HUBSPOT_API}/crm/v3/objects/${OBJECT_TYPE}`;
    const headers = {
        Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
        'Content-Type': 'application/json'
    };
    try {
        const resp = await axios.get(url, {
            params: { properties: 'nome,autor,genero' },
            headers
        });
        const books = resp.data.results;
        res.render('homepage', { title: 'Books | HubSpot Practicum', books });
    } catch (error) {
        console.error(error.response?.data || error.message);
    }
});

app.get('/update-cobj', (req, res) => {
    res.render('updates', {
        title: 'Update Custom Object Form | Integrating With HubSpot I Practicum'
    });
});

app.post('/update-cobj', async (req, res) => {
    const { nome, autor, genero } = req.body;
    const url = `${HUBSPOT_API}/crm/v3/objects/${OBJECT_TYPE}`;
    const headers = {
        Authorization: `Bearer ${PRIVATE_APP_ACCESS}`,
        'Content-Type': 'application/json'
    };
    try {
        await axios.post(url, {
            properties: { nome, autor, genero }
        }, { headers });
        res.redirect('/');
    } catch (error) {
        console.error(error.response?.data || error.message);
    }
});

app.listen(3000, () => console.log('Listening on http://localhost:3000'));