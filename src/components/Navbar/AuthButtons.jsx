import { Link } from 'react-router'

const AuthButtons = () => {
    return (
        <div className="py-4 flex justify-center items-center gap-4 flex-wrap">
            <Link className="btn btn-neutral btn-outline rounded-2xl bg-[#121212] border-0 text-white text-xl hover:bg-[#FFD859]" to="/register">
                Crear Cuenta
            </Link>
            <div className="hidden lg:block"></div>
            <Link className="btn btn-neutral btn-outline rounded-2xl bg-[#121212] border-0 text-white text-xl hover:bg-[#FFD859]" to={'/login'}>
                Iniciar sesión
            </Link>
        </div>
    )
}

export default AuthButtons
