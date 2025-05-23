import { Typography } from "@material-tailwind/react";
import { CheckSquare, Note } from "@phosphor-icons/react";
import { useState } from "react";
import { Link } from "react-router-dom";




const BottomNav = () => {
    const [isTabSelected, setIsTabSelected] = useState(true);
    return <div className="lg:hidden sticky bottom-0 left-0 border-t bg-white border-t-gray-400 -mx-6 shadow-xl flex items-center justify-around">
        <Link to={'/'}
            className={`flex items-center justify-center flex-col p-3 w-1/2 ${isTabSelected ? "bg-gray-100" : ""
                }`}
            onClick={() => setIsTabSelected(true)}
        >
            <Note size={24} weight="fill" />
            <Typography> Notes </Typography>
        </Link>
        <Link to={'/todo'}
            onClick={() => setIsTabSelected(false)}
            className={`flex items-center justify-center flex-col w-1/2 p-3 ${!isTabSelected ? "bg-gray-100" : ""
                }`}
        >
            <CheckSquare size={24} weight="regular" />
            <Typography> Todos </Typography>
        </Link>
    </div>
}

export default BottomNav