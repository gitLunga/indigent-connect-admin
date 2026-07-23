import React, {useState, useEffect} from 'react';
import {Box, Container, Typography, CircularProgress} from '@mui/material';
import {Lock as LockIcon, Visibility, VisibilityOff, Email as EmailIcon} from '@mui/icons-material';
import {useNavigate} from 'react-router-dom';
import {authAPI} from '../services/api';
import {useToast} from '../hooks/useToast';
import Navbar from '../components/Navigation/Navbar';

/* ── Dark + Red Admin Theme ── */
const T = {
    bg: '#0F172A',           // Dark navy background
    surface: '#FFFFFF',
    border: '#E2E8F0',
    text: '#0F172A',
    muted: '#64748B',
    accent: '#E30613',       // Red primary
    accentSoft: '#FFEBEE',
    darkText: '#F1F5F9',
};

const LoginPage = () => {
    const navigate = useNavigate();
    const {success, error: toastError, warning} = useToast();

    const [formData, setFormData] = useState({email: '', password: '', rememberMe: false});
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const flash = sessionStorage.getItem('auth_flash');
        if (flash) {
            try {
                const { type, text } = JSON.parse(flash);
                if (type === 'warning') warning(text, 'Session Ended');
                else toastError(text, 'Session Ended');
            } catch (_) {}
            sessionStorage.removeItem('auth_flash');
        }

        const remembered = localStorage.getItem('remember_email');
        if (remembered) setFormData(prev => ({...prev, email: remembered, rememberMe: true}));
    }, []);

    const handleChange = (e) => {
        const {name, value, checked} = e.target;
        setFormData(prev => ({...prev, [name]: name === 'rememberMe' ? checked : value}));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.email.trim()) {
            warning('Please enter your email address.', 'Email Required');
            return;
        }
        if (!formData.password) {
            warning('Please enter your password.', 'Password Required');
            return;
        }

        setLoading(true);
        try {
            const response = await authAPI.login({email: formData.email, password: formData.password});
            const responseData = response.data?.data || response.data;
            const { user, accessToken, refreshToken } = responseData;

            if (accessToken)  localStorage.setItem('adminToken', accessToken);
            if (refreshToken) localStorage.setItem('adminRefreshToken', refreshToken);

            localStorage.setItem('adminUser', JSON.stringify({
                id: user.op_user_id || user.id,
                op_user_id: user.op_user_id,
                first_name: user.first_name,
                last_name: user.last_name,
                name: user.name || `${user.first_name} ${user.last_name}`.trim(),
                email: user.email,
                user_role: user.user_role,
                department_id: user.department_id || null,
                is_super_admin: user.is_super_admin ?? false,
                must_change_password: user.must_change_password ?? false,
                has_global_access: user.has_global_access ?? false,
            }));

            if (formData.rememberMe) {
                localStorage.setItem('remember_email', formData.email);
            } else {
                localStorage.removeItem('remember_email');
            }

            const msg = response.data?.message || `Welcome back, ${user.first_name || 'Admin'}!`;

            if (user.must_change_password) {
                warning('Please set a new password before continuing.', 'Password Change Required');
                setTimeout(() => navigate('/change-password'), 900);
                return;
            }

            const route = user.user_role === 'Intake_Clerk' ? '/intake/dashboard'
                : user.user_role === 'Assessment_Officer' ? '/assessment/dashboard'
                    : '/dashboard';

            success(msg, 'Login Successful');
            setTimeout(() => navigate(route), 900);
        } catch (err) {
            const status = err.response?.status;
            const msg = err.response?.data?.message || 'Invalid email or password';
            if (status === 401) toastError(msg, 'Login Failed');
            else if (status === 404) toastError(msg, 'Account Not Found');
            else if (!err.response) toastError('No response from server. Please check your connection.', 'Connection Error');
            else toastError(msg, 'Login Failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box sx={{
            minHeight: '100vh',
            bgcolor: T.bg,
            color: T.darkText,
            fontFamily: 'Plus Jakarta Sans, sans-serif',
            position: 'relative'
        }}>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
                @keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
            `}</style>

            <Navbar />

            <Container maxWidth="lg" sx={{ pt: { xs: 8, md: 12 }, pb: 8 }}>
                <Box sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column', md: 'row' },
                    alignItems: 'center',
                    gap: 8
                }}>
                    {/* Left Side - Big Welcome Text */}
                    <Box sx={{ flex: 1, textAlign: { xs: 'center', md: 'left' } }}>
                        <Typography sx={{
                            fontSize: { xs: '2.8rem', md: '4rem' },
                            fontWeight: 800,
                            lineHeight: 1.05,
                            letterSpacing: '-0.04em',
                            mb: 2
                        }}>
                            Welcome to the<br />
                            Indigent Register<br />
                            Portal
                        </Typography>
                        <Typography sx={{
                            fontSize: '1.15rem',
                            color: '#94A3B8',
                            maxWidth: 420,
                            mx: { xs: 'auto', md: 0 }
                        }}>
                            Admin &amp; Staff Access
                        </Typography>
                    </Box>

                    {/* Right Side - Login Card */}
                    <Box sx={{
                        width: '100%',
                        maxWidth: 420,
                        bgcolor: T.surface,
                        borderRadius: '16px',
                        boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.4)',
                        overflow: 'hidden',
                        animation: 'fadeUp 0.6s ease-out'
                    }}>
                        <Box sx={{ height: 6, bgcolor: T.accent }} />

                        <Box sx={{ p: { xs: 3.5, md: 4 } }}>
                            <Box sx={{ textAlign: 'center', mb: 4 }}>
                                <Typography sx={{
                                    fontWeight: 700,
                                    fontSize: '1.35rem',
                                    color: T.text,
                                    mb: 0.5
                                }}>
                                    Start your journey by signing in below
                                </Typography>
                            </Box>

                            <Box component="form" onSubmit={handleSubmit} noValidate>
                                <InputRow
                                    label="Email Address" name="email" type="email"
                                    placeholder="Email Address" icon={EmailIcon}
                                    value={formData.email} onChange={handleChange} disabled={loading}
                                />

                                <InputRow
                                    label="Password" name="password"
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="Password" icon={LockIcon}
                                    value={formData.password} onChange={handleChange} disabled={loading}
                                    suffix={
                                        <Box component="button" type="button" onClick={() => setShowPassword(p => !p)}
                                             disabled={loading}
                                             sx={{
                                                 border: 'none', background: 'transparent', cursor: 'pointer',
                                                 color: T.muted, '&:hover': { color: T.accent }
                                             }}>
                                            {showPassword ? <VisibilityOff sx={{fontSize: 18}}/> :
                                                <Visibility sx={{fontSize: 18}}/>}
                                        </Box>
                                    }
                                />

                                {/* Remember me + Forgot */}
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                                    <Box sx={{display: 'flex', alignItems: 'center', gap: 1, cursor: 'pointer'}}
                                         onClick={() => !loading && handleChange({ target: { name: 'rememberMe', checked: !formData.rememberMe }})}>
                                        <Box sx={{
                                            width: 18, height: 18, borderRadius: '4px',
                                            border: `2px solid ${formData.rememberMe ? T.accent : '#CBD5E1'}`,
                                            bgcolor: formData.rememberMe ? T.accent : 'transparent',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                                        }}>
                                            {formData.rememberMe && <Box sx={{ width: 8, height: 5, borderLeft: '2px solid white', borderBottom: '2px solid white', transform: 'rotate(-45deg)' }} />}
                                        </Box>
                                        <Typography sx={{ fontSize: '0.85rem', color: T.text }}>Remember me</Typography>
                                    </Box>

                                    <Box component="button" type="button" onClick={() => navigate('/forgot-password')}
                                         sx={{
                                             border: 'none', bgcolor: 'transparent', color: '#0EA5E9',
                                             fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer',
                                             '&:hover': { textDecoration: 'underline' }
                                         }}>
                                        Forgot your password?
                                    </Box>
                                </Box>

                                {/* Sign In Button - Red */}
                                <Box component="button" type="submit" disabled={loading}
                                     sx={{
                                         width: '100%', py: 1.6, border: 'none',
                                         borderRadius: '10px', cursor: loading ? 'not-allowed' : 'pointer',
                                         fontWeight: 700, fontSize: '1rem',
                                         bgcolor: loading ? '#94A3B8' : T.accent,
                                         color: '#fff',
                                         boxShadow: `0 10px 15px -3px ${T.accent}50`,
                                         transition: 'all 0.2s ease',
                                         '&:hover': { bgcolor: loading ? '#94A3B8' : '#B71C1C' }
                                     }}>
                                    {loading ? (
                                        <><CircularProgress size={18} sx={{color: '#fff', mr: 1}}/> Signing in…</>
                                    ) : 'Sign In'}
                                </Box>

                                <Typography sx={{
                                    textAlign: 'center', mt: 3, fontSize: '0.8rem', color: T.muted
                                }}>
                                    Need an account?{' '}
                                    <Box component="button" type="button" onClick={() => navigate('/register')}
                                         sx={{ color: T.accent, fontWeight: 700, textDecoration: 'none', border: 'none', bgcolor: 'transparent' }}>
                                        Register here
                                    </Box>
                                </Typography>
                            </Box>
                        </Box>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
};

/* Re-used Input Component */
const InputRow = ({label, name, type, placeholder, icon: Icon, value, onChange, disabled, suffix}) => {
    const [focused, setFocused] = useState(false);
    return (
        <Box sx={{mb: 2.5}}>
            <Typography sx={{
                fontSize: '0.75rem', fontWeight: 600, color: '#475569',
                mb: 0.8, textTransform: 'uppercase', letterSpacing: '0.5px'
            }}>
                {label}
            </Typography>
            <Box sx={{
                display: 'flex', alignItems: 'center', gap: 1.5,
                bgcolor: '#F8FAFC', border: `1.5px solid ${focused ? '#E30613' : '#E2E8F0'}`,
                borderRadius: '10px', px: 2, py: 1.1,
                transition: 'all 0.2s ease',
            }}>
                {Icon && <Icon sx={{ fontSize: 18, color: focused ? '#E30613' : '#64748B' }} />}
                <input
                    name={name} type={type || 'text'} placeholder={placeholder}
                    value={value} onChange={onChange} disabled={disabled}
                    onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
                    style={{
                        border: 'none', outline: 'none', background: 'transparent',
                        flex: 1, fontSize: '0.95rem', color: '#0F172A'
                    }}
                />
                {suffix}
            </Box>
        </Box>
    );
};

export default LoginPage;