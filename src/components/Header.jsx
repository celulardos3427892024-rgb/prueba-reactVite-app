export const Header = ({ titulo }) => {
    return(
        <header className="flex justify-center items-center h-20 bg-blue-700">
            <h1 className="text-white text-2xl font-bold">{titulo}</h1>
        </header>
    );
};