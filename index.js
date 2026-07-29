const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// आपकी सभी मुख्य JSON फाइलें
const subscriptionData = require('./subscription.json');
const stateData = require('./state.json');
const profileData = require('./profile.json');
const detailsData = require('./details.json');
const languageData = require('./languagees.json');
const cwData = require('./cw.json');
const expData = require('./experiment.json');
const structData = require('./struct.json');

// लिस्ट वाली फाइलें (11 फाइलों में से जो लिस्ट से जुड़ी हैं)
const list10446 = require('./10446.json');
const list10636 = require('./10636.json');
const list10638 = require('./10638.json');

// 1. Subscription API (Mod Data)
app.get('/userservice/v1/profile/subscription', (req, res) => {
    res.json(subscriptionData);
});

// 2. State API
app.get('/userservice/v1/profile/subscription/state', (req, res) => {
    res.json(stateData);
});

// 3. Profile API
app.get('/userservice/v1/profile', (req, res) => {
    res.json(profileData);
});

// 4. Details API
app.get('/userservice/v1/details', (req, res) => {
    res.json(detailsData);
});

// 5. Languages API
app.get('/userservice/v1/languages', (req, res) => {
    res.json(languageData);
});

// 6. CW API
app.get('/userservice/v1/cw', (req, res) => {
    res.json(cwData);
});

// 7. Experiment API
app.get('/userservice/v1/experiment', (req, res) => {
    res.json(expData);
});

// 8. Struct API
app.get('/userservice/v1/struct', (req, res) => {
    res.json(structData);
});

// 9. List APIs (Dynamic - आपकी 10446, 10636, 10638 या कोई भी लिस्ट फाइल यहाँ से चल जाएगी)
app.get('/userservice/v1/list/:id', (req, res) => {
    const listId = req.params.id;
    
    if (listId === '10446') {
        res.json(list10446);
    } else if (listId === '10636') {
        res.json(list10636);
    } else if (listId === '10638') {
        res.json(list10638);
    } else {
        res.status(404).json({ code: 404, message: "List not found" });
    }
});

// 10. Fix Security Key API
app.get('/userservice/v1/key', (req, res) => {
    res.json({
        "code": 200,
        "message": "Success",
        "key": "xjaatteam_sks_secret_key"
    });
});

app.listen(PORT, () => {
    console.log(`Server is running successfully on port ${PORT}`);
});
