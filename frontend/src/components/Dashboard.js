import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardActions,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  AppBar,
  Toolbar,
  Box,
  Fab,
  Chip,
  Avatar,
  Menu,
  MenuItem
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  ExitToApp as LogoutIcon,
  Person as PersonIcon
} from '@mui/icons-material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [open, setOpen] = useState(false);
  const [taskData, setTaskData] = useState({ title: '', description: '' });
  const [editingTask, setEditingTask] = useState(null);
  const navigate = useNavigate();

  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    fetchTasks();
  }, [token, navigate]);

  const fetchTasks = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/v1/tasks', { headers });
      setTasks(response.data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
      if (error.response?.status === 401) {
        localStorage.removeItem('token');
        navigate('/login');
      }
    }
  };

  const handleOpen = (task = null) => {
    if (task) {
      setEditingTask(task);
      setTaskData({ title: task.title, description: task.description });
    } else {
      setEditingTask(null);
      setTaskData({ title: '', description: '' });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setTaskData({ title: '', description: '' });
    setEditingTask(null);
  };

  const handleChange = (e) => {
    setTaskData({
      ...taskData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingTask) {
        await axios.put(
          `http://localhost:5000/api/v1/tasks/${editingTask.id}`,
          taskData,
          { headers }
        );
      } else {
        await axios.post('http://localhost:5000/api/v1/tasks', taskData, { headers });
      }
      fetchTasks();
      handleClose();
    } catch (error) {
      console.error('Error saving task:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/v1/tasks/${id}`, { headers });
      fetchTasks();
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  return (
    <div className="app-container">
      <AppBar position="static" sx={{ background: 'transparent', boxShadow: 'none', mb: 4 }}>
        <Toolbar>
          <Typography variant="h5" component="div" sx={{ flexGrow: 1, color: '#1a237e', fontWeight: 600 }}>
            Task Manager
          </Typography>
          <IconButton
            onClick={handleMenuClick}
            size="large"
            sx={{ 
              background: 'white',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
              '&:hover': { background: '#f5f5f5' }
            }}
          >
            <PersonIcon />
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
          >
            <MenuItem onClick={handleLogout}>
              <LogoutIcon sx={{ mr: 1 }} /> Logout
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg">
        <Grid container spacing={3}>
          {tasks.map((task) => (
            <Grid item xs={12} sm={6} md={4} key={task.id}>
              <Card className="task-card">
                <CardContent>
                  <Typography variant="h6" className="task-title">
                    {task.title}
                  </Typography>
                  <Typography variant="body2" className="task-description">
                    {task.description}
                  </Typography>
                  <Box sx={{ mt: 2 }}>
                    <Chip 
                      label={task.status || 'Pending'}
                      color={task.status === 'completed' ? 'success' : 'primary'}
                      size="small"
                    />
                  </Box>
                </CardContent>
                <CardActions sx={{ justifyContent: 'flex-end' }}>
                  <IconButton 
                    onClick={() => handleOpen(task)}
                    size="small"
                    sx={{ color: '#1976d2' }}
                  >
                    <EditIcon />
                  </IconButton>
                  <IconButton 
                    onClick={() => handleDelete(task.id)}
                    size="small"
                    sx={{ color: '#d32f2f' }}
                  >
                    <DeleteIcon />
                  </IconButton>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Fab
          color="primary"
          aria-label="add"
          onClick={() => handleOpen()}
          sx={{
            position: 'fixed',
            bottom: 24,
            right: 24,
          }}
          className="add-task-button"
        >
          <AddIcon />
        </Fab>

        <Dialog 
          open={open} 
          onClose={handleClose}
          fullWidth
          maxWidth="sm"
        >
          <DialogTitle className="dialog-title">
            {editingTask ? 'Edit Task' : 'Create New Task'}
          </DialogTitle>
          <DialogContent className="dialog-content">
            <TextField
              autoFocus
              margin="dense"
              name="title"
              label="Task Title"
              type="text"
              fullWidth
              value={taskData.title}
              onChange={handleChange}
              variant="outlined"
              sx={{ mb: 2 }}
            />
            <TextField
              margin="dense"
              name="description"
              label="Task Description"
              type="text"
              fullWidth
              multiline
              rows={4}
              value={taskData.description}
              onChange={handleChange}
              variant="outlined"
            />
          </DialogContent>
          <DialogActions sx={{ padding: '16px 24px' }}>
            <Button onClick={handleClose} color="inherit">
              Cancel
            </Button>
            <Button 
              onClick={handleSubmit} 
              variant="contained"
              className="auth-submit-button"
            >
              {editingTask ? 'Update Task' : 'Create Task'}
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </div>
  );
};

export default Dashboard;