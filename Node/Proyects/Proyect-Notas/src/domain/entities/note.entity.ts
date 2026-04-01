import { CustomError } from "../errors/custom.error";


export class NoteEntity {

    constructor(
        public title: string,
        public content: string,
        public userId: string,
        public createdAt?: Date,
        public updatedAt?: Date,
        public id?: string,
    ){}

    public static fromObject ( object: { [key: string]: any } ): NoteEntity {
        
        const { id, title, content, userId, createdAt, updatedAt  } = object;

        // Validaciones
        if (!title || typeof title !== 'string') {
            throw CustomError.badRequest('Missing or invalid title');
        }

        if (!content || typeof content !== 'string') {
            throw CustomError.badRequest('Missing content');
        }

        if (!userId || typeof userId !== 'string') {
            throw CustomError.badRequest('Missing userId');
        }

        return new NoteEntity(
            title,
            content,
            userId,
            createdAt ? new Date(createdAt) : undefined,
            updatedAt ? new Date(updatedAt) : undefined,
            id
        );

    }

}
