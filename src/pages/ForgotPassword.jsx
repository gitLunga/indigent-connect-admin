import React, { useState } from 'react';
import { Box, Container, Typography, CircularProgress } from '@mui/material';
import {
    Email as EmailIcon, ArrowBack as ArrowBackIcon,
    Lock as LockIcon, MarkEmailRead as MarkEmailReadIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navigation/Navbar';
import { authAPI } from '../services/api';

/* ── Dark + Red Theme ── */
const T = {
    bg: '#0F172A',           // Dark navy
    surface: '#FFFFFF',
    border: '#E2E8F0',
    text: '#0F172A',
    muted: '#64748B',
    accent: '#E30613',       // Red
    accentSoft: '#FFEBEE',
    green: '#10B981',
    greenSoft: '#D1FAE5',
    rose: '#EF4444',
    roseSoft: '#FEE2E2',
    amber: '#F59E0B',
    amberSoft: '#FEF3C7',
    darkText: '#F1F5F9',
};

const ForgotPasswordPage = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [submittedEmail, setSubmittedEmail] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!email.trim()) { setError('Please enter your email address'); return; }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('Please enter a valid email address'); return; }

        setLoading(true);
        setError('');

        try {
            await authAPI.forgotPassword(email.trim().toLowerCase());
            setSuccess(true);
            setSubmittedEmail(email);
            setEmail('');
        } catch (err) {
            // Security: Always show success state (don't reveal if email exists)
            setSuccess(true);
            setSubmittedEmail(email);
            setEmail('');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box sx={{
            minHeight: '100vh',
            bgcolor: T.bg,
            color: T.darkText,
            fontFamily: 'Plus Jakarta Sans, sans-serif'
        }}>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
                @keyframes fadeUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
            `}</style>

            <Navbar />

            <Container maxWidth="xs" sx={{ py: { xs: 6, md: 10 } }}>
                <Box sx={{
                    bgcolor: T.surface,
                    borderRadius: '16px',
                    boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.4)',
                    overflow: 'hidden',
                    animation: 'fadeUp 0.5s ease-out'
                }}>
                    <Box sx={{ height: 6, bgcolor: success ? T.green : T.accent }} />

                    <Box sx={{ p: { xs: 3.5, md: 4.5 } }}>
                        {/* Back Button */}
                        <Box component="button" type="button" onClick={() => navigate('/login')}
                             sx={{
                                 border: 'none', bgcolor: 'transparent', cursor: 'pointer',
                                 display: 'flex', alignItems: 'center', gap: 0.7, mb: 3,
                                 color: T.muted, fontSize: '0.85rem', fontWeight: 600,
                                 '&:hover': { color: T.accent }
                             }}>
                            <ArrowBackIcon sx={{ fontSize: 16 }} />
                            Back to Login
                        </Box>

                        {success ? (
                            /* Success State */
                            <Box sx={{ textAlign: 'center' }}>
                                <Box sx={{
                                    width: 64, height: 64, borderRadius: '16px',
                                    bgcolor: T.greenSoft, display: 'flex',
                                    alignItems: 'center', justifyContent: 'center',
                                    mx: 'auto', mb: 3
                                }}>
                                    <MarkEmailReadIcon sx={{ fontSize: 32, color: T.green }} />
                                </Box>
                                <Typography sx={{
                                    fontWeight: 800, fontSize: '1.45rem',
                                    color: T.text, mb: 1
                                }}>
                                    Check Your Email
                                </Typography>
                                <Typography sx={{ fontSize: '0.95rem', color: T.muted, mb: 3 }}>
                                    We've sent password reset instructions to:
                                </Typography>
                                <Box sx={{
                                    p: 2, borderRadius: '10px',
                                    bgcolor: T.accentSoft,
                                    border: `1px solid ${T.accent}30`,
                                    mb: 4
                                }}>
                                    <Typography sx={{
                                        fontWeight: 700,
                                        fontSize: '0.95rem',
                                        color: T.accent,
                                        fontFamily: 'JetBrains Mono, monospace'
                                    }}>
                                        {submittedEmail}
                                    </Typography>
                                </Box>
                                <Typography sx={{
                                    fontSize: '0.85rem',
                                    color: T.muted,
                                    lineHeight: 1.6,
                                    mb: 4
                                }}>
                                    Check your inbox (and spam folder). The reset link expires in 1 hour.
                                </Typography>
                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                                    <Box component="button" onClick={() => navigate('/login')}
                                         sx={{
                                             width: '100%', py: 1.6, border: 'none',
                                             borderRadius: '10px', bgcolor: T.accent,
                                             color: '#fff', fontWeight: 700, cursor: 'pointer',
                                             '&:hover': { bgcolor: '#B71C1C' }
                                         }}>
                                        Return to Login
                                    </Box>
                                    <Box component="button" onClick={() => { setSuccess(false); setEmail(submittedEmail); }}
                                         sx={{
                                             width: '100%', py: 1.5, border: `1.5px solid ${T.border}`,
                                             borderRadius: '10px', bgcolor: 'transparent',
                                             color: T.muted, fontWeight: 600, cursor: 'pointer',
                                             '&:hover': { bgcolor: '#F1F5F9' }
                                         }}>
                                        Resend Email
                                    </Box>
                                </Box>
                            </Box>
                        ) : (
                            /* Request Form */
                            <>
                                <Box sx={{ textAlign: 'center', mb: 4 }}>
                                    <Box sx={{
                                        width: 56, height: 56, borderRadius: '14px',
                                        bgcolor: T.accentSoft, display: 'flex',
                                        alignItems: 'center', justifyContent: 'center',
                                        mx: 'auto', mb: 2
                                    }}>
                                        <LockIcon sx={{ fontSize: 26, color: T.accent }} />
                                    </Box>
                                    <Typography sx={{
                                        fontWeight: 800, fontSize: '1.4rem',
                                        color: T.text, mb: 1
                                    }}>
                                        Forgot Password?
                                    </Typography>
                                    <Typography sx={{ fontSize: '0.9rem', color: T.muted }}>
                                        Enter your email and we'll send reset instructions
                                    </Typography>
                                </Box>

                                {error && (
                                    <Box sx={{
                                        mb: 3, p: 2, borderRadius: '10px',
                                        bgcolor: T.roseSoft, border: `1px solid ${T.rose}30`
                                    }}>
                                        <Typography sx={{ fontSize: '0.85rem', color: T.rose, fontWeight: 600 }}>
                                            {error}
                                        </Typography>
                                    </Box>
                                )}

                                <Box component="form" onSubmit={handleSubmit} noValidate>
                                    <Typography sx={{
                                        fontSize: '0.75rem', fontWeight: 700,
                                        color: '#475569', mb: 1, textTransform: 'uppercase', letterSpacing: 0.6
                                    }}>
                                        Email Address
                                    </Typography>

                                    <Box sx={{
                                        display: 'flex', alignItems: 'center', gap: 1.5,
                                        bgcolor: '#F8FAFC', border: `1.5px solid ${error ? T.rose : '#CBD5E1'}`,
                                        borderRadius: '10px', px: 2, py: 1.2,
                                    }}>
                                        <EmailIcon sx={{ fontSize: 18, color: error ? T.rose : T.muted }} />
                                        <input
                                            type="email"
                                            placeholder="Enter your admin email"
                                            value={email}
                                            onChange={(e) => { setEmail(e.target.value); setError(''); }}
                                            disabled={loading}
                                            style={{
                                                border: 'none', outline: 'none', background: 'transparent',
                                                flex: 1, fontSize: '0.95rem', color: T.text
                                            }}
                                        />
                                    </Box>

                                    <Typography sx={{
                                        fontSize: '0.8rem', color: T.muted, mt: 1.5, mb: 4
                                    }}>
                                        Enter the email address associated with your admin account
                                    </Typography>

                                    <Box component="button" type="submit" disabled={loading || !email.trim()}
                                         sx={{
                                             width: '100%', py: 1.6, border: 'none',
                                             borderRadius: '10px', fontWeight: 700, fontSize: '1rem',
                                             bgcolor: loading || !email.trim() ? '#94A3B8' : T.accent,
                                             color: '#fff', cursor: loading || !email.trim() ? 'not-allowed' : 'pointer',
                                             boxShadow: `0 10px 15px -3px ${T.accent}50`,
                                             '&:hover': { bgcolor: loading || !email.trim() ? '#94A3B8' : '#B71C1C' }
                                         }}>
                                        {loading ? (
                                            <><CircularProgress size={18} sx={{ color: '#fff', mr: 1 }} /> Sending…</>
                                        ) : 'Send Reset Instructions'}
                                    </Box>
                                </Box>
                            </>
                        )}
                    </Box>
                </Box>

                <Typography sx={{
                    textAlign: 'center', mt: 4, fontSize: '0.8rem', color: '#64748B'
                }}>
                    Need help? Contact your system administrator.
                </Typography>
            </Container>
        </Box>
    );
};

export default ForgotPasswordPage;