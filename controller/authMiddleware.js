import {getSession} from "../services/sessionServices.js";

export function requireAuthentication(req, res, next){
    const header = req.get ? req.get("authorization") : req.headers?.authorization;
    const match = typeof header === "string" ? /^Bearer ([a-f0-9]{64})$/i.exec(header) : null;
    const session = match ? getSession(match[1]) : undefined;
    if(!session) return res.status(401).json({error: "Sign in to access this resource."});
    req.authenticatedAccountId = session.accountId;
    req.authToken = match[1];
    next();
}

export function requireAccountOwner(req, res, next){
    if(Number(req.params.accountId) !== req.authenticatedAccountId){
        return res.status(403).json({error: "You do not have access to this account."});
    }
    next();
}
