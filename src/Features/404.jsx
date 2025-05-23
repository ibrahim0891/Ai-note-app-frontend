import { Button, Typography } from "@material-tailwind/react"
import { House } from "@phosphor-icons/react"
import { Warning } from "postcss"
import { Link } from "react-router-dom"




const NotFound = () => {
    return (
        <div className="flex items-center justify-center h-screen w-screen bg-gray-50">
            <div className="text-center space-y-6">
                <div className="flex justify-center">
                    <Warning size={120} className="text-red-500" weight="thin" />
                </div>
                <Typography variant="h1" className="text-8xl font-bold text-gray-900">404</Typography>
                <Typography variant="h4" className="text-gray-700">Oops! Page not found</Typography>
                <Typography variant="paragraph" className="text-gray-600">The page you are looking for doesn't exist or has been moved.</Typography>
                <Button variant="gradient" color="red" className="mt-4">
                    <Link to={'/'} className="flex items-center gap-2">
                        <House size={20} />
                        Back to Home
                    </Link>
                </Button>
            </div>
        </div>
    )
}
export default NotFound