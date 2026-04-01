import { Router } from "express";
import { TaskController } from "./controller";
import { AuthMiddleware } from "../middlewares/auth.middleware";
import { TaskService } from "../services";




export class Task {
    
    static get routes(): Router {

        const router = Router();
        const taskService = new TaskService();
        const taskController = new TaskController(taskService);

        // middleware
        router.use(AuthMiddleware.validateToken);

        //routes
        router.get('/', taskController.getTasks);
        router.get('/:id', taskController.getTaskById);
        router.post('/', taskController.createTask);
        router.put('/:id', taskController.updateTask);
        router.delete('/:id', taskController.deleteTask);

        return router;
    }

}