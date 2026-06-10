import { Outlet } from "react-router-dom";


const Main = () => {
    return (
        <div className="min-h-[100dvh] flex flex-col">
            <Outlet />
        </div>
    );
};

export default Main;