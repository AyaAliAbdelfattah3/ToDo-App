import React, { useEffect, useMemo, useState } from "react";
import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { Divider, Grid } from "@mui/material";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import TextField from "@mui/material/TextField";

{
  /** components */
}
import Todo from "./Todo";

/** context */
import { useContext } from "react";
import { useTodos } from "../contexts/TodosContext";

import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { ToastContext } from "../contexts/ToastContext";


// useReducer 
const TodoList = () => {
 
 const {todos , dispatch}= useTodos()


  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
    const [showUpdateDialog, setShowUpdateDialog] = useState(false);
  const [updatedTodo, setUpdatedTodo] = useState({
      title: "",
      description: "",
    });
const [dialogTodo , setDialogTodo] = useState(null)
const [titleInput, setTitleInput ] = useState("")
const [displayTodosType, setDisplayTodosType] = useState("all")

const {showHideToast} = useContext(ToastContext)


 
  function handleAddClick(){
  
    dispatch({type:"added" , payload:{title:titleInput}})
    setTitleInput("")
    showHideToast("successfully Adding")
  }
useEffect(()=>{
  console.log('calling use effect')
dispatch({
  type :"get",
  
})
},[])



{/**FILTERATION ARRAYS */}

const completedTodos =  useMemo(()=>{
  return todos.filter((t)=>{
    console.log("completed")
  return t.isCompleted
})

},[todos])





const nonCompletedTodos = useMemo(()=>{
  return todos.filter((t)=>{
    console.log("not completed")
  return !t.isCompleted


  })


},[todos])



let todosToBeRender = todos


if(displayTodosType === "completed"){
  todosToBeRender = completedTodos
}else if(displayTodosType === "nonCompleted"){
  todosToBeRender = nonCompletedTodos

}else{
  todosToBeRender = todos
}


function changeDisplayType(e){
  setDisplayTodosType(e.target.value)

}






function openDeleteDialog(todo){
  setDialogTodo(todo)
  setShowDeleteDialog(true)

}



function handleDeleteConfirm(){
 dispatch ({
  type : "deleted",
  payload :dialogTodo
 })
     setShowDeleteDialog(false)
   showHideToast("Deletting Successfuly")

}

  function handelDeletecClose() {
    setShowDeleteDialog(false);
  }

  function openUpdateDialog(todo){
      setDialogTodo(todo)
      setUpdatedTodo(todo)
     setShowUpdateDialog(true)
  }
    function handelUpdateClose() {
    setShowUpdateDialog(false);
  }
  function handelUpdateConfirm() {

   dispatch({
    type : "updated",
    payload : updatedTodo
   })
   setShowUpdateDialog(false);
       showHideToast("Editting Successfuly")

  }

  const todojsx = todosToBeRender.map((t) => {
  return <Todo key={t.id}  todo={t}  showDelete={openDeleteDialog} showUpdate={openUpdateDialog}/> 
  
  })
  return (

   <>

 <Dialog
        open={showUpdateDialog}
        onClose={handelUpdateClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle
          id="alert-dialog-title"
          style={{ color: "green", fontWeight: "bold" }}
        >
          Task Title{" "}
        </DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            name="email"
            label="Edite Task"
            fullWidth
            variant="standard"
            value={updatedTodo.title}
            onChange={(e) => {
              setUpdatedTodo({
                ...updatedTodo,
                title: e.target.value,
              });
            }}
          />
          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            label=" Details"
            fullWidth
            variant="standard"
            value={updatedTodo.description}
            onChange={(e) => {
              setUpdatedTodo({
                ...updatedTodo,
                description: e.target.value,
              });
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handelUpdateConfirm}>Edit</Button>
          <Button onClick={handelUpdateClose}>Close</Button>
        </DialogActions>
      </Dialog>
   
    
     <Dialog
            open={showDeleteDialog}
            onClose={handelDeletecClose}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
          >
            <DialogTitle id="alert-dialog-title">
              Are you sure you want to delete this mission?
            </DialogTitle>
            <DialogContent>
              <DialogContentText id="alert-dialog-description">
                "Once completed, deletion cannot be undone."
              </DialogContentText>
            </DialogContent>
            <DialogActions>
              <Button onClick={handleDeleteConfirm}>Agree</Button>
              <Button onClick={handelDeletecClose}>Close</Button>
            </DialogActions>
          </Dialog>
    

     <Container maxWidth="sm">
      <Card sx={{ minWidth: 275 }} style={{ maxHeight:"80vh", overflow:"auto", }}>
        <CardContent>
          <Typography
            variant="h2"
            gutterBottom
            style={{ color: "orange", textAlign: "center" }}
          >
            ToDo List
          </Typography>
          <Divider style={{ color: "green" }} />
          {/** filtter button */}
          <ToggleButtonGroup
            value={displayTodosType}
            exclusive
            onChange={changeDisplayType}
            //   aria-label="text alignment"
            style={{
              marginTop: "20px",
              marginLeft: "100px",
              backgroundColor: "#8cdb15",
            }}
          >
            <ToggleButton
              value="all"
              aria-label="left aligned"
              style={{ color: "white" }}
            >
              All
            </ToggleButton>
            <ToggleButton
              value="completed"
              aria-label="centered"
              style={{ color: "white" }}
            >
              Completed
            </ToggleButton>
            <ToggleButton
              value="nonCompleted"
              aria-label="right aligned"
              style={{ color: "white" }}
            >
               non-Completed
            </ToggleButton>
          </ToggleButtonGroup>
          {/**All TODOOS */}
          {todojsx}
          {/**All TODOOS */}

          {/** INPUT AND BUTTON */}

          <Grid container style={{ marginTop: "20px" }} spacing={2}>
            <Grid
              size={8}
              display="flex"
              justifyContent="space-around"
              alignItems="center"
            >
              <TextField
                style={{ width: "100%" }}
                // WidthFull
                id="outlined-basic"
                label="mission"
                variant="outlined"
                value={titleInput}
                onChange={(e)=>{
                  setTitleInput(e.target.value)}}
              />
            </Grid>
            <Grid size={4} display="flex" justifyContent="space-around">
              <Button
                style={{ width: "100%", height: "100%" , color:"orange"}}
                variant="contained"
                onClick={()=>{
                  handleAddClick()
                }}
                disabled={titleInput.length == 0}   
                
              >
                Add
              </Button>
            </Grid>
          </Grid>
          {/** INPUT AND BUTTON */}
        </CardContent>
      </Card>
    
    </Container>
   </>
   
  );
};

export default TodoList;
