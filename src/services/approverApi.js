import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const getToken = () => localStorage.getItem('adminToken');

const attachToken = (config) => {
    const token = getToken();
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
};

const handle401 = (error) => {
    if (error.response?.status === 401) {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminRefreshToken');
        localStorage.removeItem('adminUser');
        window.location.href = '/login';
    }
    return Promise.reject(error);
};

const approverApi = axios.create({
    baseURL: `${API_BASE_URL}/approver`,
    headers: { 'Content-Type': 'application/json' },
});

const rootApi = axios.create({
    baseURL: API_BASE_URL,
    headers: { 'Content-Type': 'application/json' },
});

[approverApi, rootApi].forEach(inst => {
    inst.interceptors.request.use(attachToken, (err) => Promise.reject(err));
    inst.interceptors.response.use((res) => res, handle401);
});

export const approverAPI = {
    // ── Shared ────────────────────────────────────────────────────────────────
    getApplicationDetail:  (id)      => approverApi.get(`/applications/${id}`),
    getApplicationHistory: (id)      => approverApi.get(`/applications/${id}/history`),
    getMyApplicants:       (qs = '') => approverApi.get(`/my-applicants${qs ? '?' + qs : ''}`),

    // ── Intake Clerk ──────────────────────────────────────────────────────────
    // user_id removed from all calls — backend reads actor from JWT
    getIntakeQueue:        (qs = '') => approverApi.get(`/intake/queue${qs ? '?' + qs : ''}`),
    getIntakeStats:        ()        => approverApi.get('/intake/stats'),
    intakeApprove:         (id, data)=> approverApi.post(`/intake/applications/${id}/approve`, data),
    intakeReject:          (id, data)=> approverApi.post(`/intake/applications/${id}/reject`, data),

    bulkIntakeApprove:     (ids, notes)            =>
        approverApi.post('/intake/bulk-approve', { application_ids: ids, notes }),
    bulkIntakeReject:      (ids, rejection_reason) =>
        approverApi.post('/intake/bulk-reject',  { application_ids: ids, rejection_reason }),

    // ── Assessment Officer ────────────────────────────────────────────────────
    getAssessmentQueue:    (qs = '') => approverApi.get(`/assessment/queue${qs ? '?' + qs : ''}`),
    getAssessmentStats:    ()        => approverApi.get('/assessment/stats'),
    assessmentApprove:     (id, data)=> approverApi.post(`/assessment/applications/${id}/approve`, data),
    assessmentReject:      (id, data)=> approverApi.post(`/assessment/applications/${id}/reject`, data),

    bulkAssessmentApprove: (ids, notes)            =>
        approverApi.post('/assessment/bulk-approve', { application_ids: ids, notes }),
    bulkAssessmentReject:  (ids, rejection_reason) =>
        approverApi.post('/assessment/bulk-reject',  { application_ids: ids, rejection_reason }),

    // ── Notifications — identity from JWT, no user_id params ──────────────────
    getNotifications:      ()    => rootApi.get('/notifications/user'),
    getUnreadCount:        ()    => rootApi.get('/notifications/unread-count'),
    markAsRead:            (id)  => rootApi.patch(`/notifications/${id}/read`),
    markAllAsRead:         ()    => rootApi.patch('/notifications/mark-all-read'),
    deleteNotification:    (id)  => rootApi.delete(`/notifications/${id}`),

    // ── SLA (read-only, available to Intake Clerk and Assessment Officer) ─────
    getSlaBreached:        (qs = '') => rootApi.get(`/sla/breached${qs ? '?' + qs : ''}`),
    getSlaApproaching:     (qs = '') => rootApi.get(`/sla/approaching${qs ? '?' + qs : ''}`),
    getSlaDetail:          (id)      => rootApi.get(`/sla/applications/${id}`),

    // ── Password — self-service via auth endpoint ─────────────────────────────
    changePassword: (currentPw, newPw) =>
        rootApi.post('/auth/change-password', {
            current_password: currentPw,
            new_password:     newPw,
        }),

    // ── Documents (read-only for Intake Clerk/Assessment Officer review) ─────
    getUserDocuments: (userId) => approverApi.get(`/applicants/${userId}/documents`),
    viewDocument:     (docId)  => approverApi.get(`/documents/${docId}/view`),
    downloadDocument: (docId)  => approverApi.get(`/documents/${docId}/download`),
};

export default approverApi;
