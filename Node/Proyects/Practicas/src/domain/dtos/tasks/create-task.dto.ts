

export class CreateTaskDto {

    private constructor (
        public title: string,
        public done?: boolean,
    ){}

    static create(object: { [key: string]: any }): [string?, CreateTaskDto?] {
        const { title, done = false } = object;

        // Validación del título
        if (!title || typeof title !== 'string' || title.trim().length === 0) {
            return ['Title is required and must be a non-empty string'];
        }

        const parsedDone = (typeof done === 'string') ? done === 'true' : done;
        
        // Validar estado de la tarea si está presente
        if (parsedDone !== undefined && typeof parsedDone !== 'boolean') {
            return ['Invalid done status'];
        }

        return [undefined, new CreateTaskDto(title, parsedDone)];
    }
}