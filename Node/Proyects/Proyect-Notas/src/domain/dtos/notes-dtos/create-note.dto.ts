



export class CreateNoteDto {

    private constructor(
        public title: string,
        public content: string,

    ) {}

    static createNote ( object: { [key: string]: any } ): [string?, CreateNoteDto?] {

        const { title, content } = object;

        if (!title || typeof title !== 'string' || title.trim().length === 0) {
            return ['Title is required and must be a non-empty string'];
        }
        
        if ( !content || typeof content !== 'string' || content.trim().length === 0 ) {
            return ['Content es requires and must be a non-empty string'];
        }

        return [undefined, new CreateNoteDto(title, content)];
    }

}