import { Request, Response } from "express";
import { NoteRepository } from "../../domain/repositories/notes/notes.repository";
import { CustomError } from "../../domain/errors/custom.error";
import { CreateNote, DeleteNote, GetNote, GetNoteOtherUser, GetNotes, UpdateNote } from "../../application";
import { CreateNoteDto, UpdateNoteDto } from "../../domain/dtos";



export class NotesController {

    constructor (
        private readonly noteRepository: NoteRepository
    ) {}

    private handlError = (res: Response, error: unknown) => {

        if( error instanceof CustomError ) {
          res.status(error.statusCode).json({error: error.message});
          return;
        }
    
        res.status(500).json({error: 'Internal server error' });
    
      }

    getNotes = async (req: Request, res: Response) => {

        new GetNotes(this.noteRepository)
        .execute()
        .then( notes => res.json(notes))
        .catch( error => this.handlError(res, error));
    }
    
    getNoteById = async (req: Request, res: Response) => {
    
        new GetNote(this.noteRepository)
        .execute(req.params.id)
        .then( notes => res.json(notes))
        .catch( error => this.handlError(res, error));
    }

    createNote = async (req: Request, res: Response):Promise<any> => {
        const [error, createNoteDto] = CreateNoteDto.createNote(req.body);
        if ( error ) return res.status(400).json({ error });
        
        new CreateNote(this.noteRepository)
        .execute(createNoteDto!, req.params.id)
        .then( notes => res.json(notes))
        .catch( error => this.handlError(res, error));
        console.log('yara');
    }

    deleteNote = async (req: Request, res: Response) => {
        new DeleteNote(this.noteRepository).execute(req.params.id)
        .then( notes => res.json(notes))
        .catch( error => this.handlError(res, error));
    }

    updatedNote = async (req: Request, res: Response):Promise<any> => {
        const [error, updateNoteDto] = UpdateNoteDto.updateNote(req.body, req.params.id);

        if ( error ) return res.status(400).json({ error });

        new UpdateNote(this.noteRepository)
        .execute(updateNoteDto!)
        .then( notes => res.json(notes))
        .catch( error => this.handlError(res, error));
    }

    getNotesOtherUser = async (req: Request, res: Response) => {
        new GetNoteOtherUser(this.noteRepository).execute(req.params.userName)
        .then( notes => res.json(notes))
        .catch( error => this.handlError(res, error));
    }

}