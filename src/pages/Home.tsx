import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const handleNavigateClick = () => {
    navigate("/login");
  };

  return (
    <div className="flex flex-col p-6 bg-gradient-to-b from-blue-900 to-blue-500 min-h-screen m-0">
      <header className="text-center my-10">
        <h1 className="text-4xl font-bold text-white">Bienvenidos al Sistema de Admisiones</h1>
        <h2 className="text-2xl mt-4 text-white">Unidad Educativa Rafael Galeth</h2>
        <p className="text-lg mt-2 text-white">Desarrollado por ProEduTec</p>
      </header>
      <section className="text-center my-10">
        <p className="text-lg text-white">
          Nuestro sistema de admisiones está diseñado para facilitar el proceso de inscripción y gestión de estudiantes en la Unidad Educativa Rafael Galeth. Con este sistema, podrás:
        </p>
        <ul className="list-none pl-0 mt-4 text-center mx-auto max-w-2xl text-white">
          <li className="mt-2">Registrar nuevos estudiantes</li>
          <li className="mt-2">Gestionar la información de los estudiantes</li>
          <li className="mt-2">Realizar seguimiento a los procesos de inscripción</li>
          <li className="mt-2">Acceder a formularios de inscripción y comprobantes</li>
        </ul>
      </section>
      <section className="text-center my-10">
        <button className="bg-blue-700 hover:bg-blue-800 text-white py-2 px-4 rounded" onClick={handleNavigateClick}>
          Ingresar al Sistema
        </button>
      </section>
      <footer className="text-center my-10">
        <p className="text-sm text-white">© 2025 ProEduTec. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
};

export default Home;