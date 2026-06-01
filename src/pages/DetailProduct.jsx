import { useEffect } from 'react'
import { useProduct } from '../context/ProductContext'
import { useParams } from 'react-router'
import { useCart } from '../context/CartContext'

const DetailProduct = () => {
    const { id } = useParams()
    const { getProductById, product, productLoading } = useProduct()
    const { addToCart, openModal } = useCart()
    useEffect(() => {
        getProductById(id)
    }, [id, getProductById])

    const handleAddToCart = async () => {
        await addToCart(product)
        openModal()
    }

    return (
        <>
            {productLoading ? (
                <div className="loading loading-spinner"></div>
            ) : (
                <div className="mt-6 md:flex">
                    <div className="md:w-1/2 mx-5 rounded-2xl">
                        <img src={product.imageUrl} alt={product.name} className="rounded-2xl"
 />
                    </div>
                    <section className="flex flex-col gap-5 pt-2 md:pt-0 md:pl-0 md:w-1/2 mx-8">
                        <h1 className="text-5xl font-bold text-white mb-4">{product.name}</h1>
                        <p className="text-xl badge badge-warning p-6 font-bold">
                            ${product.price} USD
                        </p>
                        <p className="text-lg text-white">{product.description}</p>
                        <button
                            onClick={handleAddToCart}
                            className="btn btn-success mt-2 md:mt-auto md:btn-lg rounded-2xl  bg-[#FFD859] border-0 hover:bg-[#121212]"
                        >
                            Agregar al carrito
                        </button>
                    </section>
                </div>
            )}
        </>
    )
}

export default DetailProduct
