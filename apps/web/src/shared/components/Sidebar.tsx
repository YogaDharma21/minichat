import { Link, useLocation } from "react-router";

export default function Sidebar() {
    const { pathname } = useLocation();

    return (
        <nav className="flex flex-col h-full justify-between items-center w-[84px] shrink-0 py-[30px] px-5 bg-heyhao-grey">
            <ul className="flex flex-col gap-5">
                <li>
                    <Link to="/home/discover">
                        <img
                            src="/assets/images/logos/logo-icon.svg"
                            className="flex w-11 h-9 shrink-0"
                            alt="logo"
                        />
                    </Link>
                </li>
                <li className={`group ${pathname === "/home/discover" || pathname.startsWith("/home/discover") ? "active" : ""}`}>
                    <Link
                        to="/home/discover"
                        className="size-11 flex shrink-0 bg-white rounded-xl p-[10px] items-center justify-center group-[.active]:bg-heyhao-blue hover:ring-1 hover:ring-heyhao-blue transition-all duration-300"
                    >
                        <img
                            src="/assets/images/icons/menu.svg"
                            className="size-6 group-[.active]:hidden"
                            alt="icon"
                        />
                        <img
                            src="/assets/images/icons/Menu-white-fill.svg"
                            className="size-6 hidden group-[.active]:flex"
                            alt="icon"
                        />
                    </Link>
                </li>
                <li className={`group ${pathname === "/home/revenue" || pathname.startsWith("/home/revenue") ? "active" : ""}`}>
                    <Link
                        to="/home/revenue"
                        className="size-11 flex shrink-0 bg-white rounded-xl p-[10px] items-center justify-center group-[.active]:bg-heyhao-blue hover:ring-1 hover:ring-heyhao-blue transition-all duration-300"
                    >
                        <img
                            src="/assets/images/icons/chart-square-grey.svg"
                            className="size-6 group-[.active]:hidden"
                            alt="icon"
                        />
                        <img
                            src="/assets/images/icons/chart-square-white-fill.svg"
                            className="size-6 hidden group-[.active]:flex"
                            alt="icon"
                        />
                    </Link>
                </li>
                <li className={`group ${pathname === "/home/chat" || pathname.startsWith("/home/chat") ? "active" : ""}`}>
                    <Link
                        to="/home/chat"
                        className="size-11 flex shrink-0 bg-white rounded-xl p-[10px] items-center justify-center group-[.active]:bg-heyhao-blue hover:ring-1 hover:ring-heyhao-blue transition-all duration-300"
                    >
                        <img
                            src="/assets/images/icons/messages.svg"
                            className="size-6 group-[.active]:hidden"
                            alt="icon"
                        />
                        <img
                            src="/assets/images/icons/messages-white-fill.svg"
                            className="size-6 hidden group-[.active]:flex"
                            alt="icon"
                        />
                    </Link>
                </li>
            </ul>
            <ul className="flex flex-col gap-5">
                <li className={`group ${pathname === "/home/setting" || pathname.startsWith("/home/setting") ? "active" : ""}`}>
                    <Link
                        to="/home/setting"
                        className="size-11 flex shrink-0 bg-white rounded-xl p-[10px] items-center justify-center group-[.active]:bg-heyhao-blue hover:ring-1 hover:ring-heyhao-blue transition-all duration-300"
                    >
                        <img
                            src="/assets/images/icons/setting-2.svg"
                            className="size-6 group-[.active]:hidden"
                            alt="icon"
                        />
                        <img
                            src="/assets/images/icons/setting-2-white-fill.svg"
                            className="size-6 hidden group-[.active]:flex"
                            alt="icon"
                        />
                    </Link>
                </li>
                <li>
                    <Link
                        to="#"
                        className="size-11 flex shrink-0 bg-white rounded-full overflow-hidden hover:ring-1 hover:ring-heyhao-blue transition-all duration-300"
                    >
                        <img
                            src="/assets/images/photos/Profile User.png"
                            className="w-full h-full object-cover"
                            alt="photo"
                        />
                    </Link>
                </li>
            </ul>
        </nav>
    );
}
