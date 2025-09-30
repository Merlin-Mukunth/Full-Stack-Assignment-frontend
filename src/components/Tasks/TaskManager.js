import React, { useEffect, useState } from 'react';
import {
  IconButton, ListItem, ListItemText, Box, Typography, TextField, Button, Stack, FormControl, InputLabel, Select, MenuItem, Container,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { useSelector, useDispatch } from "react-redux";
import { fetchTasks, addTask, updateTask, deleteTask } from "../../slices/taskSlice";

const TaskManager = () => {
  const tasks = useSelector((s) => s.tasks);
  const token = useSelector((s) => s.auth.token);
  const [title, setTitle] = useState('');
  const [editingTask, setEditingTask] = useState(null);
  const [status, setStatus] = useState();

  const dispatch = useDispatch();

  useEffect(() => {
    if (token) dispatch(fetchTasks());
  }, [token, dispatch]);

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
    }
  }, [editingTask]);

  const handleStatusChange = (event) => {
    setStatus(event.target.value);
  };

  const handleSubmit = () => {
    if (title.trim() === '') {
      return;
    }
    const task = { title: title, status: status };
    if (editingTask) {
      handleUpdate();
    } else {
      dispatch(addTask(task));
    }
    setTitle('');
  };

  const handleEdit = (item) => {
    setEditingTask(item)
    setStatus(item.status);
    setTitle(item.title);
  }

  const handleUpdate = () => {
    const task = { title: title, status: status, _id: editingTask._id };
    dispatch(updateTask(task))
    setEditingTask(null);
    setTitle(null);
    setStatus(null);
  };

  const handleDelete = (id) => {
    dispatch(deleteTask(id))
  }

  console.log("status", status);

  return (
    <Container>
      <Stack direction="row" spacing={2} alignItems="center" sx={{ mt: 2 }}>
        <TextField
          label="Enter your task here"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          fullWidth
        />
        <Box sx={{ minWidth: 120 }}>
          <FormControl fullWidth>
            <InputLabel id="demo-simple-select-label">Status</InputLabel>
            <Select
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              value={status ?? ""}
              label="Status"
              onChange={handleStatusChange}
            >
              <MenuItem value="">
                <em>Select status</em> 
              </MenuItem>
              <MenuItem value='Pending'>Pending</MenuItem>
              <MenuItem value='Completed'>Completed</MenuItem>
            </Select>
          </FormControl>
        </Box>

        <Button variant="contained" onClick={handleSubmit}>
          {editingTask ? 'Update Task' : 'Add Task'}
        </Button>
      </Stack>
      {tasks.map((item) => (
        <ListItem
          sx={{ border: '1px solid #ddd', borderRadius: '5px', mb: 1 }}
          secondaryAction={
            <Box>
              <IconButton onClick={() => handleEdit(item)}><EditIcon /></IconButton>
              <IconButton onClick={() => handleDelete(item._id)}><DeleteIcon /></IconButton>
              <Box sx={{
                width: 16, height: 16, borderRadius: '50%' 
              }} />
            </Box>
          }
        >
          <ListItemText
            primary={item.title}
            secondary={<Typography variant="caption" >Status :{item.status}</Typography>}
          />
        </ListItem>
      ))}

    </Container>

  );
};

export default TaskManager;

