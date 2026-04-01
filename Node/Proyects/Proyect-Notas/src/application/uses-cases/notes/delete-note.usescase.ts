import { NoteEntity } from "../../../domain/entities/note.entity";
import { NoteRepository } from "../../../domain/repositories/notes/notes.repository";



export interface DeleteNoteUseCase {
    execute(id: string): Promise<NoteEntity>
}


export class DeleteNote implements DeleteNoteUseCase {
    
    constructor(
        private readonly repository: NoteRepository,
    ){}

    execute(id: string): Promise<NoteEntity> {
        return this.repository.deleteById(id);
    }

}