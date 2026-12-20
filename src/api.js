/* ============================================================
   ApexForge Consulting & Academy - API Client
   Centralized fetch wrapper with JWT auth and error handling
   ============================================================ */

const configuredApiBase = import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL || "";
const BASE_URL = configuredApiBase && !/^https?:\/\//i.test(configuredApiBase)
  ? `https://${configuredApiBase}`
  : configuredApiBase.replace(/\/+$/, "");

function getValidToken() {
  const token = localStorage.getItem("token");
  if (!token || token === "null" || token === "undefined") return null;
  return token;
}

async function request(path, options = {}) {
  const token = getValidToken();
  const { params, body, headers: extraHeaders, ...rest } = options;
  const query = params ? new URLSearchParams(params).toString() : "";
  const requestUrl = `${BASE_URL}${path}${query ? `${path.includes("?") ? "&" : "?"}${query}` : ""}`;
  const serializedBody = body === undefined || typeof body === "string" ? body : JSON.stringify(body);
  let res;
  try {
    res = await fetch(requestUrl, {
      ...rest,
      body: serializedBody,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(extraHeaders || {}),
      },
      credentials: "include",
    });
  } catch {
    throw new Error(`Network error: unable to reach the backend at ${BASE_URL || "http://localhost:8080"}.`);
  }
  const text = await res.text();
  let data = null;
  if (text) {
    try { data = JSON.parse(text); } catch { data = text; }
  }
  if (!res.ok) {
    const message = (data && typeof data === "object" && (data.error || data.message)) || `${res.status} ${res.statusText}${text ? `: ${text}` : ""}`;
    const err = new Error(message);
    err.status = res.status;
    throw err;
  }
  return data;
}

export function api(path, options = {}) {
  return request(path, options);
}

export const authApi = {
  signup: (fields) => api("/api/auth/signup", { method: "POST", body: fields }),
  login: (fields) => api("/api/auth/login", { method: "POST", body: fields }),
  me: () => api("/api/auth/me"),
  changePassword: (fields) => api("/api/auth/change-password", { method: "POST", body: fields }),
  updateProfile: (fields) => api("/api/auth/profile", { method: "PUT", body: fields }),
  forgotPassword: (fields) => api("/api/auth/forgot-password", { method: "POST", body: fields }),
  resetPassword: (fields) => api("/api/auth/reset-password", { method: "POST", body: fields }),
};

export const contentApi = {
  getSettings: () => api("/api/public/settings"),
  getSections: () => api("/api/sections"),
  getServices: () => api("/api/services"),
  getService: (slug) => api(`/api/services/${slug}`),
  getCaseStudies: (params) => api("/api/case-studies", { params }),
  getCaseStudy: (slug) => api(`/api/case-studies/${slug}`),
  getTestimonials: () => api("/api/testimonials"),
  getBlog: (params) => api("/api/blog", { params }),
  getBlogArticle: (slug) => api(`/api/blog/${slug}`),
};

export const consultingApi = {
  submitInquiry: (fields) => api("/api/inquiries", { method: "POST", body: fields }),
  getConsultationSlots: () => api("/api/consultations/slots"),
  bookConsultation: (fields) => api("/api/consultations/book", { method: "POST", body: fields }),
};

export const courseApi = {
  getCatalog: (params) => api("/api/courses", { params }),
  getCourse: (slug) => api(`/api/courses/${slug}`),
  getCategories: () => api("/api/categories"),
};

export const enrollmentApi = {
  getMyEnrollments: () => api("/api/enrollments/me"),
  enroll: (fields) => api("/api/enrollments", { method: "POST", body: fields }),
  getCourseLearn: (courseId) => api(`/api/courses/${courseId}/learn`),
};

export const progressApi = {
  completeLesson: (lessonId) => api(`/api/progress/lessons/${lessonId}/complete`, { method: "POST" }),
  getLessonNotes: (courseId) => api(`/api/courses/${courseId}/notes`),
  saveLessonNotes: (courseId, notes) => api(`/api/courses/${courseId}/notes`, { method: "POST", body: notes }),
};

export const quizApi = {
  getQuiz: (quizId) => api(`/api/quizzes/${quizId}`),
  submitQuiz: (quizId, answers) => api(`/api/quizzes/${quizId}/submit`, { method: "POST", body: answers }),
};

export const certificateApi = {
  getMyCertificates: () => api("/api/certificates/me"),
  verifyCertificate: (code) => api(`/api/certificates/verify/${code}`),
};

export const orderApi = {
  checkout: (fields) => api("/api/orders/checkout", { method: "POST", body: fields }),
  getMyOrders: () => api("/api/orders/me"),
};

export const instructorApi = {
  getMyCourses: () => api("/api/instructor/courses"),
  createCourse: (data) => api("/api/instructor/courses", { method: "POST", body: data }),
  updateCourse: (id, data) => api(`/api/instructor/courses/${id}`, { method: "PUT", body: data }),
  getEnrollments: () => api("/api/instructor/enrollments"),
};

export const adminApi = {
  getAnalytics: () => api("/api/admin/analytics"),
  getSettings: () => api("/api/admin/settings"),
  saveSettings: (data) => api("/api/admin/settings", { method: "PUT", body: data }),
  getUsers: () => api("/api/admin/users"),
  updateUserRole: (userId, role) => api(`/api/admin/users/${userId}/role`, { method: "PUT", body: { role } }),
  updateUserStatus: (userId, active) => api(`/api/admin/users/${userId}/status`, { method: "PATCH", body: { active } }),
  getInquiries: () => api("/api/admin/inquiries"),
  updateInquiryStatus: (id, status) => api(`/api/admin/inquiries/${id}/status`, { method: "PATCH", body: { status } }),
  getCourses: () => api("/api/admin/courses"),
  createCourse: (data) => api("/api/admin/courses", { method: "POST", body: data }),
  getCoupons: () => api("/api/admin/coupons"),
  createCoupon: (data) => api("/api/admin/coupons", { method: "POST", body: data }),
  getOrders: () => api("/api/admin/orders"),
  getAuditLogs: (params = {}) => api("/api/admin/audit-logs", { params }),
  uploadFile: (pathOrFile, maybeFile) => {
    const path = typeof pathOrFile === "string" ? pathOrFile : "/api/admin/uploads";
    const file = typeof pathOrFile === "string" ? maybeFile : pathOrFile;
    const formData = new FormData();
    formData.append("file", file);
    return fetch(`${BASE_URL}${path}`, {
      method: "POST",
      body: formData,
      credentials: "include",
      headers: { Authorization: `Bearer ${getValidToken()}` },
    }).then(async (res) => {
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        throw new Error(data?.error || data?.message || `Upload failed (${res.status})`);
      }
      return data;
    });
  },
};

export const uploadFile = adminApi.uploadFile;
