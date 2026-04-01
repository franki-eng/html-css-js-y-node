import { Request, Response } from "express";
import { CreateTaskDto, CustomError, DeleteTaskDto, GetTaskDto, UpdatedTaskDto } from "../../domain";
import { TaskService } from "../services";


export class TaskController {
 
    constructor(
        public readonly taskService: TaskService,
    ){}

    private handleError= (error: unknown, res: Response)=> {
        
        if(error instanceof CustomError){
            return res.status(error.statusCode).json({error: error.message})
        }
        console.log(`${error}`);
        return res.status(500).json({error: 'Internal server error'});
    }
    
    getTasks = (req: Request, res: Response) => {

        this.taskService.getTasks()
            .then( tasks => res.json(tasks))
            .catch(error => this.handleError(error, res))
    }
    
    getTaskById = (req: Request, res: Response): any => {
        const [error, getTask] = GetTaskDto.getTask(req.params.id);
        if(error) return res.status(400).json({error});

        this.taskService.getTaskById(getTask!)
            .then( task => res.json(task))
            .catch(error => this.handleError(error, res))
    }
    

    createTask = (req: Request, res: Response): any => {
        const [error, createTaskDto] = CreateTaskDto.create(req.body);
        if (error) return res.status(400).json({ error });
    
        // Validación de que el user ID está presente
        const userId = req.body.user?.id;
        if (!userId) return res.status(400).json({ error: 'User ID is required' });
    
        this.taskService.createTask(createTaskDto!, userId)
            .then(task => res.json(task))
            .catch(error => this.handleError(error, res));
    };

    updateTask = (req: Request, res: Response): any => {
        const [ error, updatedTaskDto ] = UpdatedTaskDto.update(req.body, req.params.id);
        if(error) return res.status(400).json({error});

        this.taskService.updateTask(updatedTaskDto!)
            .then( task => res.json(task))
            .catch(error => this.handleError(error, res))
    }

    deleteTask = (req: Request, res: Response): any => {
        const [ error, deleteTaskDto ] = DeleteTaskDto.delete(req.params.id);
        if(error) return res.status(400).json({error});

        this.taskService.deletedTask(deleteTaskDto!)
            .then( task => res.json(task))
            .catch(error => this.handleError(error, res))
    }
}