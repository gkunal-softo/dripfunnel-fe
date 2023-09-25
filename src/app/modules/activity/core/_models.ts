export type Activity = {
    userActivityId:number,
    type:string,
    lead:Lead
    campaign:Campaign
}

export type Lead={
    leadId:number,
    firstName:string,
    lastName:string,
}

export type Campaign={
    campaignId:number,
    name:string,
}