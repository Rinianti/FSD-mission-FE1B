// import Navbar from '../components/navbar'
// import Footer from '../components/footer'
// import { useState } from 'react'

// const Login = () => {
//   const [email, setEmail] = useState('')
//   const [password, setPassword] = useState('')

//   const handleSubmit = (e) => {
//     e.preventDefault()
//     alert(`Login dengan email: ${email}`)
//   }

//   return (
//     <>
//       <Navbar />
//       <main style={{padding:'20px'}}>
//         <h2>Login</h2>
//         <form onSubmit={handleSubmit}>
//           <div>
//             <label>Email:</label><br />
//             <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
//           </div>
//           <div>
//             <label>Password:</label><br />
//             <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
//           </div>
//           <button type="submit" style={{marginTop:'10px'}}>Login</button>
//         </form>
//       </main>
//       <Footer />
//     </>
//   )
// }

// export default Login
import AuthForm from "../components/AuthForm";

export default function LoginPage() {
  return <AuthForm mode="login" />;
}
