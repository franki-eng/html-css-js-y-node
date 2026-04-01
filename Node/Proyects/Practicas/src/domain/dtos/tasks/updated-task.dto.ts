import { TaskEntity } from "../../entities/task.entity";


export class UpdatedTaskDto {
 
    private constructor(
        public id: string,
        public title?: string,
        public done?: boolean,
        public userId?: string,
        public createdAt?: Date,
        public updatedAt?: Date,
    ){}

    static update ( object: { [key: string]: any }, taskId: string ): [string?, UpdatedTaskDto?] {

        const { title, done = false, userId, createdAt, updatedAt } = object;
        const id = taskId;
        // Validar ID
        if (!id || typeof id !== 'string') return ['Invalid id'];

        // Validar título si está presente
        if (title !== undefined && typeof title !== 'string') {
            return ['Invalid title'];
        }

        // Convertir done a booleano si viene como string
        const parsedDone = (typeof done === 'string') ? done === 'true' : done;
        
        // Validar estado de la tarea si está presente
        if (parsedDone !== undefined && typeof parsedDone !== 'boolean') {
            return ['Invalid done status'];
        }

        // Validar fechas si están presentes
        if (createdAt && isNaN(Date.parse(createdAt))) {
            return ['Invalid createdAt date'];
        }

        if (updatedAt && isNaN(Date.parse(updatedAt))) {
            return ['Invalid updatedAt date'];
        }


        return [undefined, new UpdatedTaskDto( id, title, parsedDone, userId, createdAt, updatedAt)];
    }

}