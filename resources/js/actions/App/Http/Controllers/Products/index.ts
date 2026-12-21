import ProductController from './ProductController'
import CategoryController from './CategoryController'

const Products = {
    ProductController: Object.assign(ProductController, ProductController),
    CategoryController: Object.assign(CategoryController, CategoryController),
}

export default Products