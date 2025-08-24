// import Navbar from '../components/Navbar'
// import Footer from '../components/Footer'
// import { useState } from 'react'

// const Register = () => {
//   const [name, setName] = useState('')
//   const [email, setEmail] = useState('')
//   const [phone, setPhone] = useState('')
//   const [password, setPassword] = useState('')

//   const handleSubmit = (e) => {
//     e.preventDefault()
//     alert(`Registrasi berhasil untuk: ${name}`)
//   }

//   return (
//     <>
//       <Navbar />
//       <main style={{padding:'20px'}}>
//         <h2>Register</h2>
//         <form onSubmit={handleSubmit}>
//           <div>
//             <label>Nama:</label><br />
//             <input type="text" value={name} onChange={(e)=>setName(e.target.value)} required />
//           </div>
//           <div>
//             <label>Email:</label><br />
//             <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
//           </div>
//           <div>
//             <label>No HP:</label><br />
//             <input type="text" value={phone} onChange={(e)=>setPhone(e.target.value)} required />
//           </div>
//           <div>
//             <label>Password:</label><br />
//             <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
//           </div>
//           <button type="submit" style={{marginTop:'10px'}}>Daftar</button>
//         </form>
//       </main>
//       <Footer />
//     </>
//   )
// }

// export default Register
import AuthForm from "../components/AuthForm";

export default function RegisterPage() {
  return <AuthForm mode="register" />;
}
