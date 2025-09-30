import React, { useState, useEffect } from 'react';
import {
    Container,
    Box,
    Tabs,
    Tab,
    TextField,
    Button,
    Typography,
    Paper
} from '@mui/material';
// import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from "react-redux";
import { register, removeMessage } from "../../slices/authSlice";
import { login } from "../../slices/authSlice";

function AuthPage() {
    const [tab, setTab] = useState(0);
    const [form, setForm] = useState({
        email: '',
        password: '',
    });
    const { message: errorMessage, status } = useSelector((state) => state.auth);
    //   const navigate = useNavigate();
    const dispatch = useDispatch();
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    useEffect(() => {
        if (message || error) {
            const timer = setTimeout(() => {
                setMessage('');
                setError('');
            }, 4000);
            return () => clearTimeout(timer);
        }
    }, [message, error]);

    useEffect(() => {
        dispatch(removeMessage())
        setForm({ email: "", password: "", username: "" })
    }, [tab]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (tab === 0) {
            dispatch(login(form))
        } else {
            dispatch(register(form))
        }
    };

    return (
        <Container maxWidth="xs">
            <Paper elevation={4} sx={{ padding: 4, mt: 10 }}>
                <Tabs value={tab} onChange={(e, newVal) => setTab(newVal)} centered>
                    <Tab label="Login" />
                    <Tab label="Sign Up" />
                </Tabs>

                <Box component="form" onSubmit={handleSubmit} mt={3}>
                    {tab === 1 && (
                        <TextField
                            fullWidth
                            margin="normal"
                            label="Name"
                            name="username"
                            value={form.name}
                            onChange={handleChange}
                            required
                        />
                    )}
                    <TextField
                        fullWidth
                        margin="normal"
                        label="Email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                    />
                    <TextField
                        fullWidth
                        margin="normal"
                        label="Password"
                        name="password"
                        type="password"
                        value={form.password}
                        onChange={handleChange}
                        required
                    />
                    {(error || (status && status === "failed")) && (
                        <Typography color="error" variant="body2" sx={{ mt: 1 }}>
                            {status && status === "failed" ? errorMessage : error}
                        </Typography>
                    )}

                    {message && (
                        <Typography color="success.main" variant="body2" sx={{ mt: 1 }}>
                            {message}
                        </Typography>
                    )}
                    <Button
                        fullWidth
                        type="submit"
                        variant="contained"
                        sx={{ mt: 2 }}
                    >
                        {tab === 0 ? 'Login' : 'Sign Up'}
                    </Button>
                </Box>

                <Typography variant="body2" align="center" sx={{ mt: 2 }}>
                    {tab === 0
                        ? <><p>Don't have an account? Click <span onClick={() => setTab(1)}>Sign Up</span></p></>
                        : <><p>Already have an account ? Click <span onClick={() => setTab(0)}>Login</span></p></>}
                </Typography>
            </Paper>
        </Container>
    );
}

export default AuthPage;
