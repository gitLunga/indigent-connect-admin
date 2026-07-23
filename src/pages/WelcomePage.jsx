import React from 'react';
import { Link } from 'react-router-dom';
import { Box, Container, Typography, Grid } from '@mui/material';
import {
    Security as SecurityIcon,
    Speed as SpeedIcon,
    ManageAccounts as ManageIcon,
    ArrowForward as ArrowIcon,
    CheckCircle as CheckIcon,
    HomeWork as MunicipalIcon,
} from '@mui/icons-material';
// import logoImage from '../assets/logo.png';
import Navbar from '../components/Navigation/Navbar';

/* ── Design tokens (red-themed to match screenshot) ── */
const T = {
    bg: '#F8F9FC',
    surface: '#FFFFFF',
    border: '#E8ECF4',
    text: '#0F1F3D',
    muted: '#6B7A99',
    accent: '#E30613',        // Primary red
    accentDark: '#B71C1C',    // Darker red for gradient
    accentSoft: '#FFEBEE',
    green: '#059669',
    greenSoft: '#D1FAE5',
    amber: '#D97706',
    amberSoft: '#FEF3C7',
    purple: '#7C3AED',
    purpleSoft: '#EDE9FE',
};

const FEATURES = [
    {
        icon: SpeedIcon, color: T.accent, soft: T.accentSoft,
        title: 'Fast & Efficient',
        desc: 'Streamlined intake and assessment for indigent registration, with real-time updates and instant access to household data.',
    },
    {
        icon: SecurityIcon, color: T.green, soft: T.greenSoft,
        title: 'Secure & Compliant',
        desc: 'Enterprise-grade security meeting municipal standards. Role-based access control with full audit trails.',
    },
    {
        icon: ManageIcon, color: T.purple, soft: T.purpleSoft,
        title: 'Powerful Management',
        desc: 'Comprehensive tools for applicant management, document verification, means-test assessment and service enrollment.',
    },
];

const BULLETS = [
    'Real-time dashboard analytics',
    'Document verification workflow',
    'Multi-region applicant management',
    'Automated SLA status notifications',
];

/* ══════════════════════════════════════════════════════════ */
const WelcomePage = () => {
    return (
        <Box sx={{ minHeight: '100vh', bgcolor: T.bg, fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600;700&display=swap');
                @keyframes fadeUp { from { opacity:0; transform:translateY(18px); } to { opacity:1; transform:translateY(0); } }
                @keyframes dotPulse { 0%,100%{ transform:scale(1); opacity:1; } 50%{ transform:scale(1.5); opacity:0.6; } }
            `}</style>
            <Navbar />

            {/* ══ Hero (Red gradient to match screenshot) ══ */}
            <Box sx={{
                background: 'linear-gradient(135deg, #E30613 0%, #B71C1C 100%)',
                color: '#fff',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
                    <Box sx={{ maxWidth: '720px', mx: 'auto', textAlign: 'center' }}>
                        {/* Badge */}
                        <Box sx={{
                            display: 'inline-flex', alignItems: 'center', gap: 1,
                            px: 2.5, py: 0.8, borderRadius: '30px',
                            bgcolor: 'rgba(255,255,255,0.15)', mb: 3,
                            border: '1px solid rgba(255,255,255,0.3)',
                        }}>
                            <MunicipalIcon sx={{ fontSize: 18, color: '#fff' }} />
                            <Typography sx={{
                                fontSize: '0.8rem', fontWeight: 700, letterSpacing: 1,
                                textTransform: 'uppercase',
                            }}>
                                Republic of South Africa
                            </Typography>
                        </Box>

                        <Typography sx={{
                            fontWeight: 800,
                            fontSize: { xs: '2.4rem', md: '3.2rem' },
                            lineHeight: 1.1,
                            mb: 3,
                            fontFamily: 'Plus Jakarta Sans, sans-serif',
                        }}>
                            Indigent Administration Portal
                        </Typography>

                        <Typography sx={{
                            fontSize: '1.1rem',
                            lineHeight: 1.6,
                            maxWidth: 620,
                            mx: 'auto',
                            mb: 6,
                            opacity: 0.95,
                        }}>
                            Your comprehensive solution for municipal indigent registration, applicant management and means-test assessment — built for the demands of modern local government.
                        </Typography>

                        {/* Apply Button - White pill style */}
                        <Box
                            component={Link}
                            to="/register"
                            sx={{
                                display: 'inline-block',
                                px: 6,
                                py: 1.8,
                                borderRadius: '50px',
                                bgcolor: '#fff',
                                color: '#E30613',
                                fontWeight: 700,
                                fontSize: '1.05rem',
                                textDecoration: 'none',
                                boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
                                transition: 'all 0.2s ease',
                                '&:hover': {
                                    transform: 'translateY(-3px)',
                                    boxShadow: '0 15px 35px rgba(0,0,0,0.2)',
                                }
                            }}
                        >
                            Get Started
                        </Box>

                        <Box
                            component={Link}
                            to="/login"
                            sx={{
                                display: 'inline-block',
                                px: 6,
                                py: 1.8,
                                borderRadius: '50px',
                                bgcolor: '#fff',
                                color: '#E30613',
                                fontWeight: 700,
                                fontSize: '1.05rem',
                                textDecoration: 'none',
                                boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
                                transition: 'all 0.2s ease',
                                '&:hover': {
                                    transform: 'translateY(-3px)',
                                    boxShadow: '0 15px 35px rgba(0,0,0,0.2)',
                                }
                            }}
                        >
                            Login
                        </Box>
                    </Box>
                </Container>
            </Box>

            {/* Keep original Features section but with red accents */}
            <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 }, bgcolor: '#fff' }}>
                <Box sx={{ textAlign: 'center', mb: 6 }}>
                    <Typography sx={{
                        fontWeight: 800, color: T.text, letterSpacing: '-0.3px', mb: 1,
                        fontSize: { xs: '1.5rem', md: '1.85rem' },
                    }}>
                        Everything you need to manage your system
                    </Typography>
                    <Typography sx={{ fontSize: '0.9rem', color: T.muted, maxWidth: 480, mx: 'auto' }}>
                        Built specifically for municipal indigent registration with compliance, security and efficiency in mind.
                    </Typography>
                </Box>
                <Grid container spacing={2.5}>
                    {FEATURES.map(({ icon: Icon, color, soft, title, desc }, i) => (
                        <Grid item xs={12} md={4} key={title}>
                            <Box sx={{
                                p: 3, borderRadius: '14px',
                                bgcolor: T.surface, border: `1px solid ${T.border}`,
                                height: '100%',
                                transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
                                '&:hover': {
                                    transform: 'translateY(-4px)',
                                    boxShadow: '0 12px 32px rgba(15,31,61,0.09)',
                                    borderColor: `${T.accent}44`,
                                },
                            }}>
                                <Box sx={{
                                    width: 46, height: 46, borderRadius: '12px',
                                    bgcolor: T.accentSoft, display: 'flex',
                                    alignItems: 'center', justifyContent: 'center', mb: 2,
                                }}>
                                    <Icon sx={{ fontSize: 22, color: T.accent }} />
                                </Box>
                                <Typography sx={{
                                    fontWeight: 700, fontSize: '0.97rem', color: T.text, mb: 0.8,
                                }}>
                                    {title}
                                </Typography>
                                <Typography sx={{
                                    fontSize: '0.82rem', color: T.muted, lineHeight: 1.65,
                                }}>
                                    {desc}
                                </Typography>
                            </Box>
                        </Grid>
                    ))}
                </Grid>
            </Container>

            {/* CTA Banner - Red theme */}
            <Box sx={{ bgcolor: T.accent, py: { xs: 5, md: 6 } }}>
                <Container maxWidth="md">
                    <Box sx={{ textAlign: 'center' }}>
                        <Typography sx={{
                            fontWeight: 800, color: '#fff', letterSpacing: '-0.3px', mb: 1.2,
                            fontSize: { xs: '1.5rem', md: '2rem' },
                        }}>
                            Ready to get started?
                        </Typography>
                        <Typography sx={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.85)', mb: 3.5 }}>
                            Already have an account? Sign in, or register for system access.
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'center', flexWrap: 'wrap' }}>
                            <Box
                                component={Link} to="/login"
                                sx={{
                                    textDecoration: 'none', px: 3, py: 1.3, borderRadius: '11px',
                                    bgcolor: '#fff', color: T.accent,
                                    fontWeight: 700, fontSize: '0.88rem',
                                    '&:hover': { bgcolor: 'rgba(255,255,255,0.9)' },
                                }}
                            >
                                Sign In
                            </Box>
                            <Box
                                component={Link} to="/register"
                                sx={{
                                    textDecoration: 'none', px: 3, py: 1.3, borderRadius: '11px',
                                    bgcolor: 'transparent', color: '#fff',
                                    fontWeight: 700, fontSize: '0.88rem',
                                    border: '1.5px solid rgba(255,255,255,0.4)',
                                    '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' },
                                }}
                            >
                                Register
                            </Box>
                        </Box>
                    </Box>
                </Container>
            </Box>

            {/* Footer */}
            <Box sx={{ bgcolor: T.surface, borderTop: `1px solid ${T.border}`, py: 2.5 }}>
                <Container maxWidth="lg">
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
                        <Typography sx={{ fontSize: '0.74rem', color: T.muted }}>
                            © {new Date().getFullYear()} IndigentConnect — Municipal Registration System
                        </Typography>
                        <Typography sx={{ fontSize: '0.74rem', color: T.muted }}>
                            Authorized personnel only
                        </Typography>
                    </Box>
                </Container>
            </Box>
        </Box>
    );
};

export default WelcomePage;