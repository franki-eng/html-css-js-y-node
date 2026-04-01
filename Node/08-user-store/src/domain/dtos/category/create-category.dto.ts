

export class CreateCategoryDto {

    private constructor(
        public readonly name: string,
        public readonly avalible: boolean,
    ){}

    static create(object: {[key: string]: any}): [string?, CreateCategoryDto?] {

        const {name, avalible = false} = object;
        let avalibleBoolean= avalible;

        if(!name) return ['Missing name'];
        if(typeof avalible !== 'boolean'){
            avalibleBoolean = (avalible === 'true');
        }

        return [undefined, new CreateCategoryDto(name, avalibleBoolean)];

    }

}