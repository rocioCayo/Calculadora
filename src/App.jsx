import { useState } from "react"

function App() {

  // -------- CONVERTIDOR --------
  const [cantidad, setCantidad] = useState(0)
  const [moneda, setMoneda] = useState("MXN")
  const [resultado, setResultado] = useState(0)

  const convertir = () => {
    let tasa = 1
    if (moneda === "MXN") tasa = 17
    if (moneda === "EUR") tasa = 0.92
    if (moneda === "GBP") tasa = 0.78

    setResultado(cantidad / tasa)
  }

  // -------- CALCULADORA BÁSICA --------
  const [num1, setNum1] = useState(0)
  const [num2, setNum2] = useState(0)
  const [resCalc, setResCalc] = useState(0)

  const sumar = () => setResCalc(Number(num1) + Number(num2))
  const restar = () => setResCalc(Number(num1) - Number(num2))
  const multiplicar = () => setResCalc(Number(num1) * Number(num2))
  const dividir = () => setResCalc(Number(num1) / Number(num2))

  // -------- IMC --------
  const [peso, setPeso] = useState(0)
  const [altura, setAltura] = useState(0)
  const [imc, setImc] = useState(0)

  const calcularIMC = () => {
    setImc(peso / (altura * altura))
  }

  return (
    <div>

      <h1>Convertidor de Moneda</h1>

      <input
        type="number"
        placeholder="Cantidad"
        onChange={(e) => setCantidad(e.target.value)}
      />

      <select onChange={(e) => setMoneda(e.target.value)}>
        <option value="MXN">Peso MXN</option>
        <option value="EUR">Euro</option>
        <option value="GBP">Libra</option>
      </select>

      <button onClick={convertir}>Convertir</button>

      <h2>{resultado}</h2>


      <hr />


      <h1>Calculadora Básica</h1>

      <input type="number" onChange={(e) => setNum1(e.target.value)} />
      <input type="number" onChange={(e) => setNum2(e.target.value)} />

      <br /><br />

      <button onClick={sumar}>+</button>
      <button onClick={restar}>-</button>
      <button onClick={multiplicar}>*</button>
      <button onClick={dividir}>/</button>

      <h2>{resCalc}</h2>


      <hr />


      <h1>Calculadora IMC</h1>

      <input
        type="number"
        placeholder="Peso (kg)"
        onChange={(e) => setPeso(e.target.value)}
      />

      <input
        type="number"
        placeholder="Altura (m)"
        onChange={(e) => setAltura(e.target.value)}
      />

      <button onClick={calcularIMC}>Calcular IMC</button>

      <h2>{imc}</h2>

    </div>
  )
}

export default App