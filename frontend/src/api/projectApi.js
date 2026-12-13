import api from "@/api/axios";
import { getCurrentUserId } from "@/utils/currentUser";

export const getProjects = async () => {
    const res = await api.get("/projects", {
        params: { userId: getCurrentUserId() }
    });

    return res.data.data;
}

export const getProject = async (projectId) => {
    const res = await api.get(`/projects/${projectId}`, {
        params: { userId: getCurrentUserId() }
    });

    return res.data.data;
}

export const createProject = async (data) => {
    const res = await api.post("/projects", {
        ...data,
        userId: getCurrentUserId(),
    });

    return res.data.data;
}

export const updateProject = async ({ projectId, data }) => {
    const res = await api.put(`/projects/${projectId}`, data, {
        params: { userId: getCurrentUserId() },
    });

    return res.data.data;
};

export const deleteProject = async (projectId) => {
    const res = api.delete(`/projects/${projectId}`, {
        params: { userId: getCurrentUserId() },
    });

    return res.data;
}