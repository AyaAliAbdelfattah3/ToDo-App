import {
  Card,
  CardContent,
  Grid,
  IconButton,
  TextField,
  Typography,
} from "@mui/material";

import CheckIcon from "@mui/icons-material/Check";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

/** context */
import { useContext } from "react";
import {  useTodos } from "../contexts/TodosContext";


import { ToastContext } from "../contexts/ToastContext";





const Todo = ({ todo, showDelete , showUpdate}) => {
  const {showHideToast} = useContext(ToastContext)

const {todos , dispatch} =useTodos()

  {
    /** EVENT HANDELER */
  }

  function handelCheckClick() {

    dispatch({type:"toggleCompleted",payload: todo})

        showHideToast(" Successfuly")

  }

  function handelDeleteClick() {
    showDelete(todo);
  }


  function handleUpdateClick() {
    

    showUpdate(todo);
  }


  return (
    <div>
      {/**UPDATTING */}

     
      <Card
        sx={{ minWidth: 275 }}
        style={{ background: "#ede261", marginTop: "10px", color: "#1d99c8" }}
        className="card"
      >
        <CardContent>
          <Grid container spacing={1}>
            <Grid size={8}>
              <Typography
                variant="h5"
                gutterBottom
                sx={{
                  textDecoration: todo.isCompleted ? "line-through" : "none",
                }}
              >
                {todo.title}
              </Typography>
              <Typography
                variant=""
                gutterBottom
                style={{
                  fontFamily: "A",
                }}
              >
                {todo.description}{" "}
              </Typography>
            </Grid>
            {/**ACTIONS BUTTONS  */}

            <Grid
              size={4}
              style={{
                display: "flex",
                justifyContent: "space-around",
                alignitems: "center",
              }}
            >
              {/*check button */}
              <IconButton
                onClick={() => {
                  handelCheckClick();
                }}
                aria-label="true"
                style={{
                  background: todo.isCompleted ? "green" : "white",
                  border: "solid 3px green",
                  color: todo.isCompleted ? "white" : "green",
                }}
                className="iconButton"
              >
                <CheckIcon />
              </IconButton>
              {/*check button */}

              {/**UPDATE BUTTON */}
              <IconButton
                onClick={handleUpdateClick}
                className="iconButton"
                aria-label="true"
                style={{
                  background: "white",
                  border: "solid 3px #0e75b5",
                  color: "#0e75b5",
                }}
              >
                <EditIcon />
              </IconButton>
              {/**UPDATE BUTTON */}

              <IconButton
                onClick={handelDeleteClick}
                className="iconButton"
                aria-label="true"
                style={{
                  background: "white",
                  border: "solid 3px red",
                  color: "red",
                }}
              >
                <DeleteIcon />
              </IconButton>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    <h1>
      
    </h1>
    </div>
  );
};

export default Todo;
