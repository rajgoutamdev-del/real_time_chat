
export type UserId = string;

export interface Chat {
    id : string;
    userId : UserId;
    name : string;
    message : string;
    upvote : UserId[];
}

export abstract class Store {
    constructor() {

    }
    initRoom(roomId : string) {

    }
    getChats(room:string, limit: number, offset: number) {

    }
    addChat(userid: UserId,nsme : string, room: string, message : string) {

    }
    upvote(userid: UserId, room : string, chatId : string) {

    }
}