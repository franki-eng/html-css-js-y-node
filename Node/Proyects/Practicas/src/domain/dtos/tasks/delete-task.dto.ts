

export class DeleteTaskDto {
    
    private constructor(
        public id: string,
    ) {}

    static delete( id: string ): [string?, DeleteTaskDto?] {

        if(!id) return ['Missing id'];
        if(typeof id !== 'string') return ['Invalid id'];

        return [undefined, new DeleteTaskDto(id)];

    }
}