import { Button } from "react-bootstrap"
import { Link } from "react-router-dom"

const AppNavbar = () => {
    return (
        <div className="d-flex justify-content-center gap-2">
            <Link to={'home'}>
                <Button>Home</Button>
            </Link>
            <Link to={'calculator'}>
                <Button>Calculator</Button>
            </Link>
            <Link to={'animation'}>
                <Button>Animation</Button>
            </Link>
            <Link to={'components'}>
                <Button>Components</Button>
            </Link>
        </div>
    )
}

export default AppNavbar