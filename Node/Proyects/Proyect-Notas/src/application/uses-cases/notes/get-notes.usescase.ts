import { NoteEntity } from "../../../domain/entities/note.entity";
import { NoteRepository } from "../../../domain/repositories/notes/notes.repository";


export interface GetNotesUseCase {
    execute(): Promise<NoteEntity[] | NoteEntity>
}

export class GetNotes implements GetNotesUseCase {
    
    constructor(
        private readonly repository: NoteRepository,
    ){}

    execute(): Promise<NoteEntity[] | NoteEntity> {
        return this.repository.get();
    }

}