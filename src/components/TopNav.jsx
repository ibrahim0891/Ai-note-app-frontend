import { Menu, MenuHandler, MenuItem, MenuList, Navbar, Spinner, Typography } from "@material-tailwind/react";
import { DotsThreeVertical, MagnifyingGlass, UserCircle } from "@phosphor-icons/react";
import axiosInstance from "../services/axios";
import { useState } from "react";



const TopNav = () => {
    const [inProgress, setInprogress] = useState(false)

    let logout = async () => {
        setInprogress(true)
        let response = await axiosInstance.post('/auth/logout')
        if (response.data.success) {
            setTimeout(() => {
                window.location.href = '/auth'
            }, 500)
        }
    }

    return <>
        <Navbar className='flex text-black justify-between items-center  sticky top-0 bg-white px-6 py-3 z-50  mb-6 force-full-width  -'>
            <Typography variant="h3"> Gen AI Note</Typography>
            <div className="flex gap-4 items-center">
                <MagnifyingGlass weight='regular' size={32} />
                {inProgress ? <Spinner /> :
                    <Menu>
                        <MenuHandler>
                            <DotsThreeVertical weight='regular' size={32} />
                        </MenuHandler>
                        <MenuList>
                            <MenuItem> Manage Category </MenuItem>
                            <MenuItem> Setting </MenuItem>
                            <MenuItem onClick={logout}> Log out </MenuItem>
                        </MenuList>
                    </Menu>
                }
            </div>
        </Navbar>
    </>
}

export default TopNav;
