import { Validators } from "../../../config";


export class CreateProductDto {

    private constructor(
        public readonly name: string,
        public readonly availible: boolean,
        public readonly price: number,
        public readonly description: string,
        public readonly user: string,
        public readonly category: string,
    ){}


    static create( props: {[key: string]: any} ): [string?, CreateProductDto?] {

        const {
            name,
            availible,
            price,
            description,
            user,
            category,
        } = props

        if(!name) return ['Missing Name'];
        if(!user) return ['Missing User'];
        if(!Validators.isMongoId(user)) return ['Invalid User ID']

        if(!category) return ['Missing Name'];
        if(!Validators.isMongoId(category)) return ['Invalid Category ID'];

        return [undefined, new CreateProductDto(
            name,
            !!availible,
            price,
            description,
            user,
            category,
        )];

    }

}