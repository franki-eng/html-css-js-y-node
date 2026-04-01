import { CategoryModel, ProductModel } from "../../data";
import { CreateProductDto, CustomError, PaginationDto } from "../../domain";



export class ProductService {

    constructor() {}

    async createProduct(createProductDto: CreateProductDto){

        const produdctExist = await CategoryModel.findOne({name: createProductDto.name});
        if( produdctExist ) throw CustomError.badRequest('Product already exist');

        try {
            
            const product = new ProductModel(createProductDto)

            await product.save();

            return product;

        } catch (error) {
            throw CustomError.internalServer(`Internal Server`);
        }

    }

    async getProducts(paginationDto: PaginationDto){

        const {page, limit} = paginationDto;

        try {

            const [total, products] = await Promise.all([
                ProductModel.countDocuments(),
                ProductModel.find()
                    .skip((page-1) * limit)
                    .limit(limit)
                    .populate('user')
                    .populate('category')
            ]);

            return {
                page: page,
                limit: limit,
                total: total,
                next: `/api/products?page=${ (page+1) }&limit=${ limit }`,
                prev: (page -1 > 0)? `/api/categories?page=${ (page-1) }&limit=${ limit }`: null,
                
                products: products 
            }

        } catch (error) {
            throw CustomError.internalServer(`Internal Server`);
        }
    }
}