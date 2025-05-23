 
import { BrowserRouter,   Navigate, Outlet, Route,   Routes } from "react-router-dom";
import useAuth from "./Features/Authentication/services/userAuth";
import Login from "./Features/Authentication/pages/Login";
import Register from "./Features/Authentication/pages/signup";
import TopNav from "./components/TopNav";
import Home from "./Features/Notes/pages/Home";
import NoteView from "./Features/Notes/pages/NoteView";
import EditNote from "./Features/Notes/pages/EditNote";
import CreateNote from "./Features/Notes/pages/CreateNote";
import NotFound from "./Features/404"; 
import Todo from "./Features/Todos/todo";
import BottomNav from "./components/BottomNav";


const ProtectedRoute = ({ userData, isAuthenticated, isLoading }) => {


    return isAuthenticated ? (
        <>
            {isLoading ? (
                <div className="h-screen w-screen flex items-center justify-center">Loading...</div>
            ) : (
                <div className="h-screen flex flex-col">
                    <TopNav />
                    <Outlet />

                    {/* <BottomNav> </BottomNav> */}
                </div>
            )}
        </>
    ) : (
        <Navigate to={"/auth"} />
    );
};


const AuthRedirector = ({ userData, isAuthenticated, isLoading }) => {
    console.log(userData, isAuthenticated, isLoading);
    return isAuthenticated ? <Navigate to={"/"} /> : <Outlet></Outlet>;
};

function App() {
    const { isAuthenticated, isLoading, user } = useAuth()

    return (
        <>
            <BrowserRouter>
                <Routes>
                    <Route
                        path="/"
                        element={
                            <ProtectedRoute
                                userData={user}
                                isAuthenticated={isAuthenticated}
                                isLoading={isLoading}
                            />
                        }
                    >
                        <Route index element={<Home />}></Route>

                    </Route>

                    <Route path="/todo" element={<Todo />}></Route>
                    <Route path="/note/:id" element={<NoteView />}></Route>
                    <Route path="/note/edit/:id" element={<EditNote />}></Route>
                    <Route path="/create" element={<CreateNote />}></Route>

                    <Route
                        path="/auth"
                        element={
                            <AuthRedirector
                                userData={user}
                                isAuthenticated={isAuthenticated}
                                isLoading={isLoading}
                            />}
                    >
                        <Route index element={<Login />} ></Route>
                        <Route
                            path='/auth/register'
                            element={<Register />}
                        ></Route>

                    </Route>
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </BrowserRouter>
        </>
    )
}

export default App
