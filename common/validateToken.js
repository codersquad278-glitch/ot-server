var jwt = require('jsonwebtoken');
function validateToken(req, res, next) {
    const token = req.headers.authorization;
    if(token) {
        jwt.verify(token, "my-token", (er,suc) => {
            if(er) {
                res.send("Invalid token");
            }else {
                next();
            }
        })
    }else {
        res.send("token missing");
    }
        
}

module.exports = validateToken;