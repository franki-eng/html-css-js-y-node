import { NoteEntity } from "../../../domain/entities/note.entity";
import { NoteRepository } from "../../../domain/repositories/notes/notes.repository";


export interface GetNoteOtherUserUseCase {
    execute(userName: string): Promise<NoteEntity[] | NoteEntity>
}

export class GetNoteOtherUser implements GetNoteOtherUserUseCase {
    
    constructor (
        private readonly repository: NoteRepository
    ) {}

    execute(userName: string): Promise<NoteEntity[] | NoteEntity> {
        return this.repository.getByUserName(userName);
    }

}