import React from 'react';
import {BrowserRouter as Router, Routes, Route, Navigate} from 'react-router-dom';
import {ThemeProvider} from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from './styles/theme';

// Layout
import MainLayout from './components/Layout/MainLayout';
import ErrorBoundary from './components/Common/ErrorBoundary';

// Pages
import LoginPage from './pages/LoginPage';
import ForgotPassword from './pages/ForgotPassword';
import Welcome from './pages/WelcomePage';
import Register from './pages/RegisterPage';

import Dashboard from './components/Dashboard/Dashboard';
import UserList from './components/Users/UserList';
import Applicants from './components/Users/Applicants';
import OperationalUsers from './components/Users/OperationalUsers';
import UserDetail from './components/Users/UserDetail';
import Statistics from './components/Dashboard/Statistics';
import SearchPage from './components/Users/SearchPage';

import AdminApplications from './components/Users/AdminApplications';
import SLAMonitor from './components/SLA/SLAMonitor';
import ProfileSettings from './components/Settings/ProfileSettings';

import IntakeDashboard from './components/approver/IntakeDashboard';
import AssessmentDashboard from './components/approver/AssessmentDashboard';

import ReportsPage          from './components/Reports/ReportsPage';
import AuditLogViewer       from './components/Audit/AuditLogViewer';
import ApprovalDelegation   from './components/Delegation/ApprovalDelegation';
import BudgetTracker        from './components/Budget/BudgetTracker';
import ExecutiveDashboard   from './components/Dashboard/ExecutiveDashboard';

import './assets/styling/styles.css';


import {PageLoader} from './components/Common/LoadingSpinner';

function App() {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline/>
            <ErrorBoundary>
                <Router>
                    <React.Suspense fallback={<PageLoader/>}>
                        <Routes>
                            {/* Auth pages (just normal pages for now) */}
                            <Route path="/" element={<Navigate to="/welcome" replace/>}/>
                            <Route path="/login" element={<LoginPage/>}/>
                            <Route path="/forgot-password" element={<ForgotPassword/>}/>
                            <Route path="/welcome" element={<Welcome/>}/>
                            <Route path="/register" element={<Register/>}/>

                            {/* App pages */}
                            <Route
                                path="/dashboard"
                                element={
                                    <MainLayout>
                                        <Dashboard/>
                                    </MainLayout>
                                }
                            />

                            <Route
                                path="/users"
                                element={
                                    <MainLayout>
                                        <UserList/>
                                    </MainLayout>
                                }
                            />

                            <Route
                                path="/applicants"
                                element={
                                    <MainLayout>
                                        <Applicants/>
                                    </MainLayout>
                                }
                            />

                            <Route
                                path="/applicants/:id"
                                element={
                                    <MainLayout>
                                        <UserDetail/>
                                    </MainLayout>
                                }
                            />

                            <Route
                                path="/operational-users"
                                element={
                                    <MainLayout>
                                        <OperationalUsers/>
                                    </MainLayout>
                                }
                            />

                            <Route
                                path="/operational-users/:id"
                                element={
                                    <MainLayout>
                                        <UserDetail/>
                                    </MainLayout>
                                }
                            />

                            {/* Applications Management */}
                            <Route
                                path="/admin/applications"
                                element={
                                    <MainLayout>
                                        <AdminApplications/>
                                    </MainLayout>
                                }
                            />

                            <Route
                                path="/statistics"
                                element={
                                    <MainLayout>
                                        <Statistics/>
                                    </MainLayout>
                                }
                            />

                            <Route
                                path="/search"
                                element={
                                    <MainLayout>
                                        <SearchPage/>
                                    </MainLayout>
                                }
                            />

                            <Route
                                path="/admin/sla"
                                element={
                                    <MainLayout>
                                        <SLAMonitor/>
                                    </MainLayout>
                                }
                            />

                            <Route
                                path="/settings/profile"
                                element={
                                    <MainLayout>
                                        <ProfileSettings/>
                                    </MainLayout>
                                }
                            />

                            <Route path="/intake/dashboard" element={<IntakeDashboard/>}/>
                            <Route path="/assessment/dashboard" element={<AssessmentDashboard/>}/>

                            {/* ── New pages ── */}
                            <Route path="/reports" element={<MainLayout><ReportsPage/></MainLayout>}/>
                            <Route path="/audit" element={<MainLayout><AuditLogViewer/></MainLayout>}/>
                            <Route path="/delegation" element={<MainLayout><ApprovalDelegation/></MainLayout>}/>
                            <Route path="/budget" element={<MainLayout><BudgetTracker/></MainLayout>}/>
                            <Route path="/executive" element={<MainLayout><ExecutiveDashboard/></MainLayout>}/>

                            {/* Fallback */}
                            <Route path="*" element={<Navigate to="/"/>}/>
                        </Routes>
                    </React.Suspense>
                </Router>
            </ErrorBoundary>
        </ThemeProvider>
    );
}

export default App;
