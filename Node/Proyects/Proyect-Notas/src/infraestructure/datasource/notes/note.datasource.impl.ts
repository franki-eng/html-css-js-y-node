import { prisma } from "../../../data/postgres";
import { NoteDatasource } from "../../../domain/datasource/note/note.datasource";
import { CreateNoteDto, UpdateNoteDto } from "../../../domain/dtos";
import { NoteEntity } from "../../../domain/entities/note.entity";
import { CustomError } from "../../../domain/errors/custom.error";




export class NoteDatasourceImpl implements NoteDatasource {
    
    async get(): Promise<NoteEntity[] | NoteEntity> {
        
        const allNotes = await  prisma.note.findMany();
        
        // comprueba si es un array, por que puede ser que solo exista una nota y no varias
        if ( Array.isArray(allNotes) ) {
            return allNotes.map( note => NoteEntity.fromObject(note));
        }

        return allNotes;
    }
    async getById(id: string): Promise<NoteEntity> {
        
        const noteExist = await prisma.note.findUnique({
            where: {
                id: id,
            }
        });

        if ( !noteExist ) throw CustomError.notFound(`Note with ${id} not found`);

        return NoteEntity.fromObject(noteExist);
    }
    async create(createNoteDto: CreateNoteDto, idUser: string): Promise<NoteEntity> {
        
        const note = await prisma.note.create({
            data: {
                title: createNoteDto.title,
                content: createNoteDto.content,
                userId: idUser,
            }
        });

        return NoteEntity.fromObject(note);

    }
    async updateById(updateNoteDto: UpdateNoteDto): Promise<NoteEntity> {
        
        await this.getById(updateNoteDto.id!);

        const updatedNote = await prisma.note.update({
            where: {
                id: updateNoteDto.id
            },
            data: updateNoteDto!.values
        })

        return NoteEntity.fromObject(updatedNote);
    }
    async deleteById(id: string): Promise<NoteEntity> {
        
        await this.getById(id);

        const noteDeleted = await prisma.note.delete({
            where: { id }
        });

        return NoteEntity.fromObject(noteDeleted);

    }
    async getByUserName(userName: string): Promise<NoteEntity[] | NoteEntity> {
        
        const user = await prisma.user.findUnique({
            where: { userName },
        });
    
        console.log({user})
        if (!user) throw CustomError.notFound('User not found');
    
        const notesOtherUser =  await prisma.note.findMany({
            where: { userId: user.id } // Filtramos por el ID del usuario
        });

        if( Array.isArray(notesOtherUser)) {
            return  notesOtherUser.map( note => NoteEntity.fromObject(note))
        }

        return notesOtherUser;
    }

}