var express = require('express');
var router = express.Router();
var jwt = require('jsonwebtoken');

router.post("/login", (req, res) => {
    const { uid, pwd } = req.body;
    if(uid == 'nit' && pwd == 'nit'){
        var token = jwt.sign(req.body, "my-token");
        res.status(200).send({token});
    }else{
        res.status(401).send({message:"Please check entered Uid or Password"});
    }
})

module.exports = router;