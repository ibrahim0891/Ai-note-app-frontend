import { Button, Menu, MenuHandler, MenuItem, MenuList, Navbar, Typography } from "@material-tailwind/react"
import { CaretLeft, Check, DotsThreeVertical } from "@phosphor-icons/react"
import { Link } from "react-router-dom"


const SubpageNavBar = ({ actionMenuList, pageTitle, actionButtonProps }) => {
    return (
        <Navbar className="sticky top-0 z-30 rounded-none text-black flex px-6 py-4 items-center justify-between ">
            <Link to={'/'}>
                <CaretLeft size={24}> </CaretLeft>
            </Link>

            <Typography variant="h5" className="w-full capitalize text-center">
                {pageTitle}
            </Typography>
            {actionMenuList ? <Menu>
                <MenuHandler>
                    <DotsThreeVertical size={24}> </DotsThreeVertical>
                </MenuHandler>
                <MenuList>
                    {actionMenuList.map((item, index) => <MenuItem onClick={item.action}> {item.label}</MenuItem>)}
                </MenuList>
            </Menu> : <p></p>}
            {
                actionButtonProps ? <Check size={24} onClick={actionButtonProps.action}></Check> : <p></p>
            }

        </Navbar>
    )
}
export default SubpageNavBar