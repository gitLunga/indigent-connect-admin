import React, { useState, useEffect, useCallback } from 'react';
import {
    Box, Typography, Card, Grid, Button,
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
    TextField, MenuItem, Alert, CircularProgress,
    Dialog, DialogTitle, DialogContent, DialogActions,
    IconButton,
} from '@mui/material';
import {
    Add as AddIcon, Delete as DeleteIcon, Refresh as RefreshIcon,
} from '@mui/icons-material';
import { budgetAPI, adminAPI } from '../../services/api';
import { T } from '../Layout/Sidebar';

// ── Upsert dialog ─────────────────────────────────────────────────────────────
function UpsertBudgetDialog({ open, onClose, onSave }) {
    const [deptId,   setDeptId]   = useState('');
    const [depts,    setDepts]    = useState([]);
    const [year,     setYear]     = useState(new Date().getFullYear().toString());
    const [ceiling,  setCeiling]  = useState('');
    const [notes,    setNotes]    = useState('');
    const [loading,  setLoading]  = useState(false);
    const [error,    setError]    = useState(null);

    useEffect(() => {
        if (!open) return;
        setDeptId(''); setYear(new Date().getFullYear().toString()); setCeiling(''); setNotes(''); setError(null);
        adminAPI.getDepartments().then(res => setDepts(res.data.data || [])).catch(() => {});
    }, [open]);

    const save = async () => {
        setLoading(true); setError(null);
        try {
            await budgetAPI.upsert({ department_id: deptId, fiscal_year: year, monthly_ceiling: ceiling, notes });
            onSave();
        } catch (e) { setError(e.response?.data?.message || e.message); }
        finally { setLoading(false); }
    };

    return (
        <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
            <DialogTitle sx={{ fontWeight: 700 }}>Set Department Budget</DialogTitle>
            <DialogContent>
                {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
                <Typography sx={{ fontSize: '0.85rem', color: T.muted, mb: 2 }}>
                    Set the monthly subsidy allocation ceiling for a department. If a record already exists for the same department and year it will be updated.
                </Typography>
                <Grid container spacing={2}>
                    <Grid item xs={12}>
                        <TextField select fullWidth size="small" label="Department" value={deptId}
                            onChange={e => setDeptId(e.target.value)}>
                            <MenuItem value="">— Select department —</MenuItem>
                            {depts.map(d => (
                                <MenuItem key={d.id} value={d.code || d.name}>
                                    {d.name}{d.code ? ` (${d.code})` : ''}
                                </MenuItem>
                            ))}
                        </TextField>
                    </Grid>
                    <Grid item xs={6}>
                        <TextField fullWidth size="small" label="Fiscal Year" type="number" value={year}
                            onChange={e => setYear(e.target.value)} />
                    </Grid>
                    <Grid item xs={6}>
                        <TextField fullWidth size="small" label="Monthly Ceiling (R)" type="number" value={ceiling}
                            onChange={e => setCeiling(e.target.value)} />
                    </Grid>
                    <Grid item xs={12}>
                        <TextField fullWidth size="small" label="Notes (optional)" value={notes}
                            onChange={e => setNotes(e.target.value)} />
                    </Grid>
                </Grid>
            </DialogContent>
            <DialogActions sx={{ px: 3, pb: 2 }}>
                <Button onClick={onClose} sx={{ textTransform: 'none' }}>Cancel</Button>
                <Button variant="contained" onClick={save} disabled={loading || !deptId || !ceiling}
                    sx={{ bgcolor: T.accent, '&:hover': { bgcolor: T.accentMid }, textTransform: 'none', fontWeight: 700 }}>
                    {loading ? <CircularProgress size={16} sx={{ color: '#fff' }} /> : 'Save Budget'}
                </Button>
            </DialogActions>
        </Dialog>
    );
}

export default function BudgetTracker() {
    const [budgets,   setBudgets]   = useState([]);
    const [loading,   setLoading]   = useState(false);
    const [error,     setError]     = useState(null);
    const [year,      setYear]      = useState(new Date().getFullYear().toString());
    const [upsertDlg, setUpsertDlg] = useState(false);
    const [delLoading, setDelLoad]  = useState(null);

    const loadBudgets = useCallback(async () => {
        setLoading(true); setError(null);
        try {
            const budgetRes = await budgetAPI.list(`fiscal_year=${year}`);
            setBudgets(budgetRes.data.data);
        } catch (e) { setError(e.response?.data?.message || e.message); }
        finally { setLoading(false); }
    }, [year]);

    useEffect(() => { loadBudgets(); }, [loadBudgets]);

    const deleteBudget = async (id) => {
        setDelLoad(id);
        try {
            await budgetAPI.remove(id);
            await loadBudgets();
        } catch (e) { setError(e.response?.data?.message || e.message); }
        finally { setDelLoad(null); }
    };

    const onSaved = () => { setUpsertDlg(false); loadBudgets(); };

    return (
        <Box sx={{ p: 3, bgcolor: T.bg, minHeight: '100vh' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
                <Box>
                    <Typography sx={{ fontSize: '1.4rem', fontWeight: 800, color: T.text }}>Budget Tracker</Typography>
                    <Typography sx={{ fontSize: '0.85rem', color: T.muted, mt: 0.3 }}>
                        Manage subsidy allocation ceilings per department.
                    </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
                    <TextField select size="small" label="Fiscal Year" value={year} onChange={e => setYear(e.target.value)} sx={{ minWidth: 110 }}>
                        {[0,1,2].map(offset => {
                            const y = (new Date().getFullYear() - offset).toString();
                            return <MenuItem key={y} value={y}>{y}</MenuItem>;
                        })}
                    </TextField>
                    <Button variant="outlined" startIcon={<RefreshIcon />} onClick={loadBudgets} disabled={loading}
                        sx={{ borderColor: T.border, color: T.text, borderRadius: '8px', textTransform: 'none', fontWeight: 700 }}>
                        Refresh
                    </Button>
                    <Button variant="contained" startIcon={<AddIcon />} onClick={() => setUpsertDlg(true)}
                        sx={{ bgcolor: T.accent, '&:hover': { bgcolor: T.accentMid }, borderRadius: '8px', textTransform: 'none', fontWeight: 700 }}>
                        Set Budget
                    </Button>
                </Box>
            </Box>

            {/* Summary card */}
            <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid item xs={6} sm={3}>
                    <Card sx={{ border: `1px solid ${T.border}`, borderRadius: '12px', boxShadow: 'none', p: '16px' }}>
                        <Typography sx={{ fontSize: '0.7rem', fontWeight: 700, color: T.muted, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Budgets Configured</Typography>
                        <Typography sx={{ fontSize: '1.4rem', fontWeight: 800, color: T.text, mt: 0.4 }}>
                            {budgets.length}
                        </Typography>
                    </Card>
                </Grid>
            </Grid>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            {/* Budget ceilings management */}
            <Card sx={{ border: `1px solid ${T.border}`, borderRadius: '14px', boxShadow: 'none' }}>
                <Box sx={{ p: 2, borderBottom: `1px solid ${T.border}` }}>
                    <Typography sx={{ fontWeight: 700, fontSize: '0.9rem', color: T.text }}>Configured Budget Ceilings — FY {year}</Typography>
                </Box>
                <TableContainer>
                    <Table size="small">
                        <TableHead>
                            <TableRow>
                                {['Department','Fiscal Year','Monthly Ceiling','Annual Ceiling','Notes','Set By','Actions'].map(h => (
                                    <TableCell key={h} sx={{ fontWeight: 700, fontSize: '0.7rem', textTransform: 'uppercase', color: T.muted, bgcolor: T.bg }}>{h}</TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {loading && (
                                <TableRow><TableCell colSpan={7} sx={{ textAlign: 'center', py: 4 }}><CircularProgress size={24} /></TableCell></TableRow>
                            )}
                            {!loading && budgets.length === 0 && (
                                <TableRow><TableCell colSpan={7} sx={{ textAlign: 'center', color: T.muted, py: 3 }}>No budgets configured for this year.</TableCell></TableRow>
                            )}
                            {budgets.map(b => (
                                <TableRow key={b.budget_id} hover sx={{ '&:last-child td': { border: 0 } }}>
                                    <TableCell sx={{ fontSize: '0.8rem', fontWeight: 600 }}>{b.department_id}</TableCell>
                                    <TableCell sx={{ fontSize: '0.8rem' }}>{b.fiscal_year}</TableCell>
                                    <TableCell sx={{ fontSize: '0.8rem', fontWeight: 700 }}>
                                        R {Number(b.monthly_ceiling).toLocaleString('en-ZA', { minimumFractionDigits: 2 })}
                                    </TableCell>
                                    <TableCell sx={{ fontSize: '0.8rem', color: T.muted }}>
                                        R {Number(b.annual_ceiling).toLocaleString('en-ZA', { minimumFractionDigits: 2 })}
                                    </TableCell>
                                    <TableCell sx={{ fontSize: '0.75rem', color: T.muted }}>{b.notes || '—'}</TableCell>
                                    <TableCell sx={{ fontSize: '0.75rem', color: T.muted }}>{b.created_by_first} {b.created_by_last}</TableCell>
                                    <TableCell>
                                        <IconButton size="small" onClick={() => deleteBudget(b.budget_id)}
                                            disabled={delLoading === b.budget_id}
                                            sx={{ color: T.rose }}>
                                            {delLoading === b.budget_id ? <CircularProgress size={16} /> : <DeleteIcon fontSize="small" />}
                                        </IconButton>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Card>

            <UpsertBudgetDialog open={upsertDlg} onClose={() => setUpsertDlg(false)} onSave={onSaved} />
        </Box>
    );
}
