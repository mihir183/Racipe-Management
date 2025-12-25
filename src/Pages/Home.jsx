import React, { useEffect, useState } from "react";
import Navbar from "../Component/Navbar";
import { useDispatch, useSelector } from "react-redux";
import { deleteRacipe, viewRacipe } from "../feature/racipeSlice";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const Home = () => {
  const [data, setData] = useState([]);

  const dispatch = useDispatch();

  const { racipeList } = useSelector((state) => state.racipe);

  function delRacipe(id) {
    dispatch(deleteRacipe(id))
      .then((res) => {
        toast.success("Recipe Delete Successfully....!");
      })
      .catch((err) => console.log(err));
  }

  function getRacipe() {
    dispatch(viewRacipe());
  }

  useEffect(() => {
    getRacipe();
  }, []);
  return (
    <>
      <Navbar />

      <table className="w-5xl mx-auto table capitalize text-center">
        <thead>
          <tr>
            <td>No</td>
            <td>Racipe Name</td>
            <td>Category</td>
            <td>action</td>
          </tr>
        </thead>

        <tbody>
          {racipeList.length === 0 ? (
            <tr className="capitalize row-span-full text-center">no data</tr>
          ) : (
            racipeList.map((ele, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{ele.name}</td>
                <td>{ele.category}</td>
                <td>
                  <button
                    className="capitalize bg-red-600 text-white py-1 px-3 rounded"
                    onClick={() => {
                      delRacipe(ele.id);
                    }}
                  >
                    delete
                  </button>
                  <Link to={`/update/${ele.id}`}>
                    <button className="capitalize bg-blue-700 rounded py-1 px-3 text-white">edit</button>
                  </Link>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </>
  );
};

export default Home;
