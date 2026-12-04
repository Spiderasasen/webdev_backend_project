import {randomBytes} from "node:crypto";

const sessions = new Map();
const sessionLifetimeMs = 8 * 60 * 60 * 1000;

export function createSession(accountId){
    const token = randomBytes(32).toString("hex");
    sessions.set(token, {accountId, expiresAt: Date.now() + sessionLifetimeMs});
    return token;
}

export function getSession(token){
    const session = sessions.get(token);
    if(!session) return undefined;
    if(session.expiresAt <= Date.now()){
        sessions.delete(token);
        return undefined;
    }
    return session;
}

export function deleteSession(token){
    return sessions.delete(token);
}
