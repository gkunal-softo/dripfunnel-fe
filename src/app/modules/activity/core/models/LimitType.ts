export interface LimitType{
    emailRequest:Limits,
    endorsements:Limits,
    follows:Limits,
    inMail:Limits,
    likes:Limits,
    message:Limits,
    request:Limits,
    views:Limits,
    range:number,
    userActivityLimitId:number
}

export interface Limits{
    full:number,
    userLimit:string,
    limited:number
}



