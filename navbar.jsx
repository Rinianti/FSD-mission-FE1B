import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav style={{background:'#333', padding:'10px'}}>
      <Link to="/" style={{color:'#fff', marginRight:'10px'}}>Home</Link>
      <Link to="/login" style={{color:'#fff', marginRight:'10px'}}>Login</Link>
      <Link to="/register" style={{color:'#fff'}}>Register</Link>
    </nav>
  )
}

export default Navbar
