


export class GetTaskDto {

    private constructor(
        public id: string,
    ) {}

    static getTask( id: string ): [string?, GetTaskDto?] {

        if(!id) return ['Missing id'];
        if(typeof id !== 'string') return ['Invalid id'];

        return [undefined, new GetTaskDto(id)];
    }

}