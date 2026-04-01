import { CreateNoteDto, UpdateNoteDto } from "../../dtos";
import { NoteEntity } from "../../entities/note.entity";



export abstract class NoteRepository {

    abstract get ():Promise<NoteEntity[] | NoteEntity>;

    abstract getById ( id: string ):Promise<NoteEntity>;
    
    abstract create ( createNoteDto: CreateNoteDto, idUser: string ):Promise<NoteEntity>;
    
    abstract updateById ( updateNoteDto: UpdateNoteDto ):Promise<NoteEntity>;

    abstract deleteById ( id: string ):Promise<NoteEntity>;

    abstract getByUserName ( userName: string ):Promise<NoteEntity[] | NoteEntity>;

}