import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen  bg-linear-to-br from-blue-100 to-indigo-50">
      <h1 className="text-4xl font-bold text-gray-800 mb-3"> Sala de Viento</h1>
      <p className="text-gray-600 mb-8 text-lg">Chat del Aire (Simulación)</p>

      <Link
        to="/chat"
        className="px-6 py-3 bg-indigo-600 text-white rounded-xl text-lg shadow-md hover:bg-indigo-700 transition-all"
      >
        Entrar al Chat
      </Link>
    </div>
  );
}
