import InputGroup from "./InputGroup";

export default function AuthForm({ mode = "register" }) {
  const isRegister = mode === "register";

  return (
    <div className="form-container">
      <img src="/images/Logo.png" alt="CHILL Logo" className="logo" />
      <h2>{isRegister ? "Daftar" : "Masuk"}</h2>
      <p>Selamat datang!</p>

      <form>
        <InputGroup
          label="Username"
          type="text"
          placeholder="Masukkan username"
          id="username"
        />

        <InputGroup
          label="Kata Sandi"
          type="password"
          placeholder="Masukkan kata sandi"
          id="password1"
        />

        {isRegister && (
          <InputGroup
            label="Konfirmasi Kata Sandi"
            type="password"
            placeholder="Masukkan kata sandi"
            id="password2"
          />
        )}

        <p className="login-link">
          {isRegister ? "Sudah punya akun?" : "Belum punya akun?"}{" "}
          <a href={isRegister ? "/login" : "/register"}>
            {isRegister ? "Masuk" : "Daftar"}
          </a>
        </p>

        <button type="submit" className="btn-daftar">
          {isRegister ? "Daftar" : "Masuk"}
        </button>

        <div className="divider">Atau</div>

        <button type="button" className="btn-google">
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="Google"
          />
          {isRegister ? "Daftar dengan Google" : "Masuk dengan Google"}
        </button>
      </form>
    </div>
  );
}
