export const Nav = () => {
    const estEncabezado = 'flex justify-center items-center cursor-pointer bg-white w-30 h-10 hover:bg-gray-950 hover:text-white transition duration-300 rounded';
    return(
    <nav className="flex justify-end bg-gray-300 h-20">
        <ul className="flex gap-8 m-5">
            <li className={estEncabezado}>Inicio</li>
            <li className={estEncabezado}>Contenido</li>
            <li className={estEncabezado}>Contactos</li>
        </ul>
    </nav>
    );
}