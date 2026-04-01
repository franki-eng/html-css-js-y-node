import { UpdateNoteDto } from "../../../domain/dtos";
import { NoteEntity } from "../../../domain/entities/note.entity";
import { NoteRepository } from "../../../domain/repositories/notes/notes.repository";


export interface UpdateNoteUseCase {
    execute(dto: UpdateNoteDto): Promise<NoteEntity>
}


export class UpdateNote implements UpdateNoteUseCase {
    
    constructor(
        private readonly repository: NoteRepository,
    ){}

    execute(dto: UpdateNoteDto): Promise<NoteEntity> {
        return this.repository.updateById(dto);
    }
}