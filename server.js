const express = require('express');
const firebaseAdmin = require('firebase-admin');
const bodyParser = require('body-parser');

const app = express();
const port = process.env.PORT || 3000;

const serviceAccount = require('./firebaseAdminConfig.json');

firebaseAdmin.initializeApp({
  credential: firebaseAdmin.credential.cert(serviceAccount),
});

app.get('/users', async (req, res) => {
    const db = firebaseAdmin.firestore();
    try {
        const snapshot = await db.collection('test').get();
        const data = snapshot.docs.map(doc => doc.data());
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch users' });
    }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});