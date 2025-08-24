import Navbar from '../components/navbar'
import Footer from '../components/footer'

const Home = () => {
return (
<>
<Navbar />
<main style={{padding:'20px'}}>
<h1>MOVIE STREAMING PLATFORM</h1>
<p>Chill adalah aplikasi berbasis web yang dirancang untuk memberi pengguna akses ke library film dan acara TV yang luas dari perangkat mereka.
Chill menawarkan antarmuka yang ramah pengguna yang memungkinkan pengguna mencari film dan acara TV, dan mulai menonton secara instan.
Chill menawarkan rekomendasi hasil personalisasi berdasarkan kebiasaan menonton pengguna, membantu pengguna menemukan film dan acara TV baru yang mungkin tidak mereka temukan sebelumnya. Selain itu,
Chill juga menawarkan konten orisinil, termasuk film dan dan acara TV yang hanya dapat ditemukan di aplikasi Chill, menjadikannya sumber yang unik dan berharga bagi pengguna.</p>
</main>
<Footer />
</>
)
}

export default Home
