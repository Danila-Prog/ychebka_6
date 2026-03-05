import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

function App() {
  const login = useRef(null)
  const password = useRef(null)
  const [error, setError] = useState("")
  const navigate = useNavigate()

  return (
    <form className="mx-auto" onSubmit={async (e) => {
      e.preventDefault()
      const res = await fetch(`http://localhost:8080/auth?login=${login.current.value}&password=${password.current.value}`)
      const data = await res.json()

      if (data.message) {
        setError(data.message)
        return;
      }

      localStorage.setItem("fio", `${data[0].lastname} ${data[0].name} ${data[0].surname}`)

      switch (data[0].idrole) {
        case 1: { navigate('/admin'); break; }
        case 2: {navigate('/manager'); break; } 
        case 3: {navigate('/client'); break; }
        default: {break}
      }

      setError("")
    }}>
      <h1>Войти</h1>
      <input type="text" placeholder="login" ref={login} className='w-[200px] border rounded-lg px-2 py-1 ' />
      <input type="password" placeholder='password' ref={password} className='w-[200px] border rounded-lg px-2 py-1' />

      {error && <span className="text-sm text-red-500">{error}</span>}

      <button className="bg-achent">Войти</button>
    </form>
  );
}

export default App;
