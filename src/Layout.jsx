import { lazy } from "react"
const Home = lazy(()=>import("./Pages/Home"))
const AddRacipe = lazy(()=>import("./Pages/Add_Racipe"))
export const Routing = [
    {
        path : "/home",
        element : Home
    },
    {
        path : "/add",
        element : AddRacipe
    },
    {
        path : "/update/:id",
        element : AddRacipe
    },
]