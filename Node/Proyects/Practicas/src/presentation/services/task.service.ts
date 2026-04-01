import { prisma } from "../../data/postgres";
import { CreateTaskDto, CustomError, DeleteTaskDto, GetTaskDto, UpdatedTaskDto } from "../../domain";
import { TaskEntity } from "../../domain/entities/task.entity";



export class TaskService {

    public async getTasks() {
    
        const tasks = await prisma.task.findMany();
        if (!tasks) throw CustomError.badRequest('Tasks not found');

        
        console.log(tasks);
        return tasks;
    }

    public async getTaskById(getTaskDto: GetTaskDto) {
        const task = await prisma.task.findUnique({
            where: {
                id: getTaskDto.id
            }
        });

        if (!task) throw CustomError.badRequest('Task not found');

        const taskEntity = await TaskEntity.fromObject(task);

        return taskEntity;
    }
    
    public async createTask(createTaskDto: CreateTaskDto, idUser: string) {

        const newtask = await prisma.task.create({
            data: {
                title: createTaskDto.title,
                done: createTaskDto.done,
                userId: idUser
            }
        });

        if(!newtask) throw CustomError.badRequest('Error creating task');

        const task = await TaskEntity.fromObject(newtask);

        return task;
    }

    public async updateTask(updatedTaskDto: UpdatedTaskDto) {

        const taskExist = await prisma.task.findUnique({
            where: {
                id: updatedTaskDto.id
            }
        });
    
        if (!taskExist) throw CustomError.badRequest('Task not found');
    
        const task = await prisma.task.update({
            where: {
                id: updatedTaskDto.id
            },
            data: {
                title: updatedTaskDto.title ?? taskExist.title,
                done: updatedTaskDto.done ?? taskExist.done,
                userId: updatedTaskDto.userId ?? taskExist.userId,
                updatedAt: new Date(),
            }
        });        
    
        return task;
    }

    public async deletedTask ( deleteTaskDto: DeleteTaskDto ) {

        const taskDeletd = await prisma.task.delete({
            where: {
                id: deleteTaskDto.id
            }
        })

        if(!taskDeletd) throw CustomError.badRequest('Error deleting task');
        
        return taskDeletd;
    }
}