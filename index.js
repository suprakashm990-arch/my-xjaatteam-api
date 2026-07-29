const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/userservice/v1/profile/subscription', (req, res) => {
    res.json({
        "code": 200,
        "message": "Success",
        "data": {
            "subStat": "2",
            "plan": "Premium Plan",
            "cta": "Renew now",
            "valdTxt": "Valid till: 23rd August, 2026",
            "pvend": "JUSPAY",
            "sectionTile": {
                "id": "10461",
                "lyt": "TS1",
                "acttxt": "",
                "text": "Top 10"
            },
            "valEp": 1787453568000,
            "mdActv": false
        }
    });
});

app.get('/userservice/v1/profile/subscription/state', (req, res) => {
    res.json({
        "code": 200,
        "message": "Success",
        "data": {
            "subStat": "2",
            "mc": "0"
        }
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
