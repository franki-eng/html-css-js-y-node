


export class UpdateNoteDto {

    private constructor (
        public id?: string,
        public title?: string,
        public content?: string,
        public userId?: string,
        public createdAt?: Date,
        public updatedAt?: Date,
    ) {}

    get values() {
        const returnObj: {[key: string]: any} = {};

        if ( this.title ) returnObj.title = this.title;
        if ( this.content ) returnObj.content = this.content;
        if ( this.userId ) returnObj.userId = this.userId;
        if ( this.createdAt ) returnObj.createdAt = this.createdAt;
        if ( this.updatedAt ) returnObj.updatedAt = this.updatedAt;

        return returnObj;
    }

    static updateNote ( object: { [key: string]: any }, idNote: string ): [string?, UpdateNoteDto?] {

        const { title, content, userId, createdAt, updatedAt } = object;

        if ( !idNote || typeof idNote !== 'string' ) {
            return ['Id required or type is invalid'];
        }

        if ( !idNote || typeof idNote !== 'string' ) {
            return ['Id required or type is invalid'];
        }

        if ( !content || typeof content !== 'string' ) {
            return ['Id required or type is invalid'];
        }

        if ( !userId || typeof userId !== 'string' ) {
            return ['Id required or type is invalid'];
        }

        if (createdAt && isNaN(Date.parse(createdAt))) {
            return ['Invalid createdAt date'];
        }

        if (updatedAt && isNaN(Date.parse(updatedAt))) {
            return ['Invalid updatedAt date'];
        }


        return [undefined, new UpdateNoteDto(idNote, title, content, userId, createdAt, updatedAt)];
    }

}