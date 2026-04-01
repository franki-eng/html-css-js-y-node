import { NoteDatasource } from "../../../domain/datasource/note/note.datasource";
import { CreateNoteDto, UpdateNoteDto } from "../../../domain/dtos";
import { NoteEntity } from "../../../domain/entities/note.entity";
import { NoteRepository } from "../../../domain/repositories/notes/notes.repository";



export class NoteRespositoryImpl implements NoteRepository {
    
    constructor (
        private readonly datasource: NoteDatasource
    ) {}
    
    get(): Promise<NoteEntity[] | NoteEntity> {
        
        return this.datasource.get();

    }
    getById(id: string): Promise<NoteEntity> {
        
        return this.datasource.getById(id);

    }
    create(createNoteDto: CreateNoteDto, idUser: string): Promise<NoteEntity> {
        
        return this.datasource.create(createNoteDto, idUser);

    }
    updateById(updateNoteDto: UpdateNoteDto): Promise<NoteEntity> {
        
        return this.datasource.updateById(updateNoteDto);

    }
    deleteById(id: string): Promise<NoteEntity> {
        
        return this.datasource.deleteById(id);

    }
    getByUserName(userName: string): Promise<NoteEntity[] |  NoteEntity> {
        
        return this.datasource.getByUserName(userName);

    }

}