import React, { useEffect } from "react";
import Navbar from "../Component/Navbar";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { addRacipe, viewRacipe } from "../feature/racipeSlice";
import { useParams } from "react-router-dom";

const Add_Racipe = () => {
  const { register, handleSubmit, reset } = useForm();
  const { id } = useParams()

  const dispatch = useDispatch();

  const {racipeList} = useSelector((state)=>state.racipe)

  async function add(data) {
    await dispatch(addRacipe(data))
      .then((res) => {
        alert("Done");
      })
      .catch((err) => {
        console.log(err);
      });
  }

  async function getSingleRacipe(id){
    if(id){
      dispatch(viewRacipe())
      const single = racipeList.find((ele)=>ele.id == id)
      reset(single)
    }
  }

  useEffect(()=>{
      getSingleRacipe(id)
  },[id])
  return (
    <>
      <Navbar />
      <div className="w-4xl mx-auto mt-5">
        <form onSubmit={handleSubmit(add)}>
          <label htmlFor="" className="capitalize mb-2">
            racipe name
          </label>
          <input
            type="text"
            {...register("name")}
            className="w-full border border-black mb-2 py-1 rounded"
            placeholder="Enter Racipe Name"
          />
          <label htmlFor="" className="capitalize mb-2">
            racipe category
          </label>
          <select
            {...register("category")}
            className="w-full py-1 border border-black rounded"
          >
            <option value="indian" selected>
              indian
            </option>
            <option value="russian">russian</option>
            <option value="panjabi">panjabi</option>
            <option value="maxican">maxican</option>
            <option value="south Indian">south Indian</option>
          </select>
          <label htmlFor="" className="capitalize mb-2">
            description
          </label>
          <textarea
            {...register("description")}
            className="w-full border border-black row-span-5"
          ></textarea>
          <button className="capitalize py-2 px-4 bg-blue-400 rounded-md mt-2">
            add racipe
          </button>
        </form>
      </div>
    </>
  );
};

export default Add_Racipe;
