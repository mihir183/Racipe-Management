import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { signOut } from 'firebase/auth'
import auth from "../../firebase"

const Navbar = () => {

  const navigate = useNavigate()

  function logout(){
    signOut(auth)
    .then((res)=>{
      navigate("/")
    })
    .catch((err)=>{
      toast.error(err)
    })
  }
  return (
    <>
      <div className='w-6xl mx-auto flex items-center justify-between py-3'>
        <h2 className='capitalize text-[35px]'>my racipe</h2>
        <ul className='hidden md:flex gap-5 capitalize items-center'>
          <li><Link to="/home">home</Link></li>
          <li>
            <Link to="/add">add recipe</Link>
          </li>
          <li className='hover:cursor-pointer bg-red-600 p-1 px-3 rounded-md text-white' onClick={logout}>logout</li>
        </ul>
      </div>
    </> 
  )
}

export default Navbar
