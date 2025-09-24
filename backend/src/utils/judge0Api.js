const axios = require('axios');

const JUDGE0_URL = process.env.BACKEND_JUDGE0_URL || 'http://server:2358';
const JUDGE0_TOKEN = process.env.JUDGE0_TOKEN || 'qKTpn2pC5vrbBYru5RY6STLhjhxxACEZ';

const judge0Api = axios.create({
    baseURL: JUDGE0_URL,
    headers: {
        'Content-Type': 'application/json',
        'CodeCraft-Auth-Token': JUDGE0_TOKEN
    }
});

module.exports = judge0Api;