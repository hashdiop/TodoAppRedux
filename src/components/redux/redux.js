import { configureStore, createSlice } from "@reduxjs/toolkit";

//Slice des Todo 
// Tranche d'etat globale 
const TodoSlice = createSlice(
    {
        //Le nom
        name:"todo",
        //L'etat initiale
        initialState:[
    { id: 1, text: "Faire les courses", done: false },
    { id: 2, text: "Ménage !", done: true },
  ],
  //Les reducers ou interactions
  reducers:{
    //reception de l'etat actuel par state et description de l'action enlui fournissant le payload(id)
    //Ajout de tache
    addTask:(state, action)=>{
        const newTask = {
            id : Date.now(),
            done : false,
            text : action.payload
            
        };
        state.push(newTask)
    },
    //marquage de tache (Done or Undone)
    toggleTask:(state, action)=>{
        const task = state.find(t => t.id===action.payload)
        task.done = !task.done  
    },
    // Suppression de tache
    deleteTask:(state, action)=>{
        state = state.filter(t => t.id !== action.payload)
        return state
    }
  }
    })


//Creation du store ou magasin

export const Store = configureStore({
    reducer : {
        todo : TodoSlice.reducer
    }
})

//Gestion de creation des actions (Action creator)
export const createToggle = (id) => {
    return {type : 'todo/toggleTask',payload : id}
}


export const {addTask,deleteTask,toggleTask}=TodoSlice.actions