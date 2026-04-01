import { CustomError } from "../errors/custom.error";

export class TaskEntity {

    constructor(
        public title: string,
        public done: boolean = false,
        public userId?: string,
        public id?: string,
        public createdAt?: Date,
        public updatedAt?: Date
    ) {}

    static fromObject(object: { [key: string]: any }) {
        const { id, title, done, userId, createdAt, updatedAt } = object;

        // Validaciones
        if (!title || typeof title !== 'string') {
            throw CustomError.badRequest('Missing or invalid title');
        }

        if (done !== undefined && typeof done !== 'boolean') {
            throw CustomError.badRequest('Invalid done status');
        }

        if (!userId || typeof userId !== 'string') {
            throw CustomError.badRequest('Missing userId');
        }

        return new TaskEntity(
            title,
            done ?? false,
            userId,
            id,
            createdAt ? new Date(createdAt) : undefined,
            updatedAt ? new Date(updatedAt) : undefined
        );
    }
}