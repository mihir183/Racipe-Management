import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../API";

export const addRacipe = createAsyncThunk('addRacipe', async (data) => {
    try {
        const res = await api.post('racipe', data)
        return res.data
    } catch (error) {
        console.log(error)
    }
})

export const viewRacipe  =createAsyncThunk("viewRacipe",async()=>{
    try{
        const res = await api.get('racipe')
        return res.data
    }catch(err){
        console.log(err)
    }
})

export const deleteRacipe = createAsyncThunk("deleleRacipe",async(id)=>{
    try{
        const res = await api.delete(`racipe/${id}`)
        return res.data 
    }catch(err){
        console.log(err)
    }
})

const racipeSlice = createSlice({
    name: 'racipe',
    initialState: {
        racipeList: []
    },
    reducers: {},
    extraReducers:(builder)=>{
        builder
        .addCase(addRacipe.fulfilled,(state,action)=>{
            state.racipeList.push(action.payload)
        })
        .addCase(viewRacipe.fulfilled,(state,action)=>{
            state.racipeList = action.payload
        })
        .addCase(deleteRacipe.fulfilled,(state,action)=>{
            const { id } = action.payload
            const newData = state.racipeList.filter((ele)=>ele.id !== id)
            state.racipeList = newData
        })
    }
   
})

export default racipeSlice.reducer