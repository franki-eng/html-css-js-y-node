import { NoteEntity } from "../../../domain/entities/note.entity";
import { NoteRepository } from "../../../domain/repositories/notes/notes.repository";



export interface GetNoteUseCase {
    execute(id: string): Promise<NoteEntity>
}


export class GetNote implements GetNoteUseCase{
    
    constructor(
        private readonly repository: NoteRepository,
    ){}
 
    execute(id: string): Promise<NoteEntity> {
        return this.repository.getById(id);
    }

}