import { CategoryModel } from "../../data";
import { CreateCategoryDto, CustomError, PaginationDto, UserEntity } from "../../domain";



export class CategoryService {

    constructor() {}

    async createCategory(createCategoryDto: CreateCategoryDto, user: UserEntity){

        const categoryExist = await CategoryModel.findOne({name: createCategoryDto.name});
        if( categoryExist ) throw CustomError.badRequest('Category already exist');

        try {
            
            const category = new CategoryModel({
                ...createCategoryDto,
                user: user.id
            })

            await category.save();

            return {
                id: category.id,
                name: category.name,
                avalible: category.avalible
            }

        } catch (error) {
            throw CustomError.internalServer(`Internal Server`);
        }

    }

    async getCategories(paginationDto: PaginationDto){

        const {page, limit} = paginationDto;

        try {
            
            // const total = await CategoryModel.countDocuments();
            // const allCategories = await CategoryModel.find()
            //     .skip((page-1) * limit)
            //     .limit((limit))

            const [total, allCategories] = await Promise.all([
                CategoryModel.countDocuments(),
                CategoryModel.find()
                    .skip((page-1) * limit)
                    .limit(limit)
            ]);

            if(allCategories.length === 0) throw CustomError.notFound('Categories no found');

            return {
                page: page,
                limit: limit,
                total: total,
                next: `/api/categories?page=${ (page+1) }&limit=${ limit }`,
                prev: (page -1 > 0)? `/api/categories?page=${ (page-1) }&limit=${ limit }`: null,
                categories: allCategories.map(category => {
                    return {
                        id: category.id,
                        name: category.name,
                        avalible: category.avalible,
                    }
                })
            }

        } catch (error) {
            throw CustomError.internalServer(`Internal Server`);
        }

        // retornar arreglo de las categorias
    }
}