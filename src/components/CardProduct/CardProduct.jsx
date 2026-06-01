import { Link } from 'react-router'
import { useUser } from '../../Context/UserContext'
import { useCart } from '../../Context/CartContext'
import { FaShoppingCart } from 'react-icons/fa'

const CardProduct = ({
    product: { _id, name, imageUrl, description, price, stock },
}) => {
    const { isAuthenticated } = useUser()
    const { addToCart, loading, openModal } = useCart()

    const handleAddToCart = async () => {
        await addToCart({ _id, name, price, imageUrl, description, stock })
        openModal() // Abrir el modal del carrito despues de agregar el producto
    }

    return (
<div className="card bg-base-100 w-70 lg:w-[30%] m-3">                <figure>
                <img
                    className="aspect-[9/9] object-cover"
                    src={imageUrl}
                    alt="Tazas"
                />
            </figure>
            <div className="card-body bg-[#363333] rounded-b-2xl">
                <h2 className="card-title text-white">{name}</h2>
<div className="badge badge-warning font-bold text-xl px-5 py-4 my-3 rounded-2xl text-[#292929] bg-white">
    ${price} USD
</div>                <div className='text-white'>{description}</div>
                <div className="card-actions justify-between mt-4">
                    <Link
                        to={`/detailProduct/${_id}`}
                        className="btn btn-info btn-sm md:btn-md rounded-2xl font-bold text-xl text-white bg-[#FFA959] border-0 hover:bg-[#292929]"
                    >
                        Ver detalles
                    </Link>

                    <button
                        onClick={handleAddToCart}
                        disabled={loading || stock === 0}
                        className="btn btn-success btn-sm md:btn-md rounded-2xl font-bold text-xl text-white bg-[#FFD859] border-0 hover:bg-[#292929]"
                    >
                        <FaShoppingCart size={16} />
                        {stock === 0 ? 'Sin stock' : 'Agregar'}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default CardProduct
