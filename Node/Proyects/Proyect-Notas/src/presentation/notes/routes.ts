import { Router } from "express";
import { NotesController } from "./controller";
import { AuthMiddleware } from "../middlewares/auth.middleware";
import { NoteDatasourceImpl } from "../../infraestructure/datasource/notes/note.datasource.impl";
import { NoteRespositoryImpl } from "../../infraestructure/repositories/notes/note.repository.impl";



export class NotesRoutes {
 
    static get routes (): Router {

        const router = Router();
        const dataSource = new NoteDatasourceImpl();
        const noteRepository = new NoteRespositoryImpl(dataSource);

        const controller = new NotesController(noteRepository); 

        router.use(AuthMiddleware.validateToken);

        router.get('/', controller.getNotes);
        router.get('/:id', controller.getNoteById);
        router.post('/:id', controller.createNote);
        router.put('/:id', controller.updatedNote);
        router.get('/userName/:userName', controller.getNotesOtherUser);
        router.delete('/:id', controller.deleteNote);
        

        return router;
    }

}