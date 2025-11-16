import { Link } from 'react-router'
import { useCart } from '../../contexts/CartContext'
import './Navbar.css'

function Navbar({ tab, setTab, setToken }) {
    const { getCartCount, getProductCount } = useCart()

    return (
        <div className="navbar-buttons">
            <Link to={'/home'}>
                <button
                    className={
                        'btn ' + (tab === 'home' ? 'btn-primary' : 'btn-outline-primary')
                    }
                    onClick={() => setTab('home')}
                >
                    Home
                </button>
            </Link>

            <Link to={'/calculator'}>
                <button
                    className={
                        'btn ' + (tab === 'calculator' ? 'btn-primary' : 'btn-outline-primary')
                    }
                    onClick={() => setTab('calculator')}
                >
                    Calculator
                </button>
            </Link>

            <Link to={'/animation'}>
                <button
                    className={
                        'btn ' + (tab === 'animation' ? 'btn-primary' : 'btn-outline-primary')
                    }
                    onClick={() => setTab('animation')}
                >
                    Animation
                </button>
            </Link>

            <Link to={'/components'}>
                <button
                    className={
                        'btn ' + (tab === 'components' ? 'btn-primary' : 'btn-outline-primary')
                    }
                    onClick={() => setTab('components')}
                >
                    Components
                </button>
            </Link>

            <Link to={'/todo'}>
                <button
                    className={
                        'btn ' + (tab === 'todo' ? 'btn-primary' : 'btn-outline-primary')
                    }
                    onClick={() => setTab('todo')}
                >
                    Todo
                </button>
            </Link>

            <Link to={'/product'}>
                <button
                    className={
                        'btn ' + (tab === 'product' ? 'btn-primary' : 'btn-outline-primary')
                    }
                    onClick={() => setTab('product')}
                >
                    Product ({getProductCount()})
                </button>
            </Link>

            <Link to={'/cart'}>
                <button
                    className={
                        'btn ' + (tab === 'cart' ? 'btn-primary' : 'btn-outline-primary') + ' cart-button'
                    }
                    onClick={() => setTab('cart')}
                >
                    Cart
                    {getCartCount() > 0 && <span className="cart-badge">{getCartCount()}</span>}
                </button>
            </Link>
            <button className='btn btn-outline-danger' style={{ marginLeft: '1rem' }} onClick={() => { setToken('') }}>Logout</button>
        </div>

    )
}

export default Navbar