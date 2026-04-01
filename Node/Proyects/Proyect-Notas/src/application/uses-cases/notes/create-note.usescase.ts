import { CreateNoteDto } from "../../../domain/dtos";
import { NoteEntity } from "../../../domain/entities/note.entity";
import { NoteRepository } from "../../../domain/repositories/notes/notes.repository";


export interface CreateTodoUseCase {
    execute(dto: CreateNoteDto, idUser: string): Promise<NoteEntity>
}


export class CreateNote implements CreateTodoUseCase {
    
    constructor(
        private readonly repository: NoteRepository,
    ){}

    execute(dto: CreateNoteDto, idUser: string): Promise<NoteEntity> {
        return this.repository.create(dto, idUser);
    }

}