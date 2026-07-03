const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

// --- Solutions ---

export interface Solution {
  id: number;
  icon: string;
  title: string;
  description: string;
  details: string | null;
}

export interface Project {
  id: number;
  solution_id: number;
  title: string;
  description: string;
  client_name: string | null;
  status: string;
}

export interface SolutionWithProjects extends Solution {
  projects: Project[];
}

export async function getSolutions(): Promise<Solution[]> {
  const res = await fetch(`${API_URL}/api/solutions`);
  if (!res.ok) throw new Error("Failed to fetch solutions");
  return res.json();
}

export async function getSolution(id: number): Promise<SolutionWithProjects> {
  const res = await fetch(`${API_URL}/api/solutions/${id}`);
  if (!res.ok) throw new Error("Solution not found");
  return res.json();
}

// --- Admin: Solutions CRUD ---

export async function createSolution(token: string, data: { icon: string; title: string; description: string; details?: string }) {
  const res = await fetch(`${API_URL}/api/solutions`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create solution");
  return res.json();
}

export async function updateSolution(token: string, id: number, data: { icon?: string; title?: string; description?: string; details?: string }) {
  const res = await fetch(`${API_URL}/api/solutions/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update solution");
  return res.json();
}

export async function deleteSolution(token: string, id: number) {
  const res = await fetch(`${API_URL}/api/solutions/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error("Failed to delete solution");
}

// --- Admin: Projects CRUD ---

export async function getAllProjects(token: string): Promise<Project[]> {
  const res = await fetch(`${API_URL}/api/projects`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error("Failed to fetch projects");
  return res.json();
}

export async function createProject(token: string, data: { solution_id: number; title: string; description: string; client_name?: string; status?: string }) {
  const res = await fetch(`${API_URL}/api/projects`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create project");
  return res.json();
}

export async function updateProject(token: string, id: number, data: Record<string, unknown>) {
  const res = await fetch(`${API_URL}/api/projects/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update project");
  return res.json();
}

export async function deleteProject(token: string, id: number) {
  const res = await fetch(`${API_URL}/api/projects/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error("Failed to delete project");
}

// --- Contact ---

export async function submitContact(data: {
  name: string;
  email: string;
  phone?: string;
  company_name?: string;
  country?: string;
  job_title?: string;
  job_details: string;
}) {
  const res = await fetch(`${API_URL}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.detail || "Failed to submit inquiry");
  }
  return res.json();
}

// --- Admin: Inquiry actions ---

export async function markInquiryViewed(token: string, id: number) {
  const res = await fetch(`${API_URL}/api/admin/inquiries/${id}/viewed`, {
    method: "PATCH",
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error("Failed to mark as viewed");
  return res.json();
}

export async function deleteInquiry(token: string, id: number) {
  const res = await fetch(`${API_URL}/api/admin/inquiries/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error("Failed to delete inquiry");
}

// --- Auth ---

export async function loginAdmin(username: string, password: string) {
  const res = await fetch(`${API_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.detail || "Login failed");
  }
  return res.json();
}

// --- Admin: Inquiries ---

export async function getInquiries(token: string) {
  const res = await fetch(`${API_URL}/api/admin/inquiries`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) {
    if (res.status === 401) throw new Error("Unauthorized");
    throw new Error("Failed to fetch inquiries");
  }
  return res.json();
}
