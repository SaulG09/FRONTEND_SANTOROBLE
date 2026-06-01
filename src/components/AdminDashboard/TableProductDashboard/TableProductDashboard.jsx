import { Link } from 'react-router'
import { useProduct } from '../../../context/ProductContext'
import TableProducts from './TableProducts'

const TableProductDashboard = () => {
    const { products, producstLoding } = useProduct()

    return (
        <>
            <div className="flex items-center gap-4 justify-center text-white">
                <h1>Admin Productos</h1>
                <Link
                    to="/admin/dashboard/products/createProduct"
                    className="btn btn-primary rounded-2xl  text-white text-xl bg-[#FFD859] border-0 hover:bg-[#121212] my-5"
                >
                    Crear Producto
                </Link>
            </div>
            <div className="overflow-x-auto">
                {producstLoding ? (
                    <div className="loading loading-spinner"></div>
                ) : (
                    <TableProducts products={products} />
                )}
            </div>
        </>
    )
}

export default TableProductDashboard
