export const getCurrentUserId = () => 
    localStorage.getItem("userId") || import.meta.env.VITE_DEV_USER_ID;