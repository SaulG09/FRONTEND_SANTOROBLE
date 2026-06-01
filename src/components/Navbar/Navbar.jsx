import { Link } from 'react-router'
import AuthButtons from './AuthButtons'
import Cart from './Cart'
import UserDropDown from './UserDropDown'
import { useUser } from '../../context/UserContext'
const Navbar = () => {
    const { loading, userInfo } = useUser()

    return (
        <header>
            <AuthButtons />
            <nav className="navbar bg-base-100 shadow-sm lg:rounded-box w-full">
                <div className="navbar-start">
                    <Link className="btn btn-ghost text-xl" to="/">
                        Santo Roble MX
                    </Link>
                </div>
                <div className="navbar-end gap-3">
                    {userInfo?.isAdmin && (
                        <Link
                            to="/admin/dashboard/products"
                            className="btn btn-primary rounded-2xl text-white bg-[#FFA959] border-0 hover:bg-[#121212]"
                        >
                            {' '}
                            Dashboard
                        </Link>
                    )}
                    <Cart />
                    {!loading && userInfo?.username && <UserDropDown />}
                </div>
            </nav>
        </header>
    )
}

export default Navbar
