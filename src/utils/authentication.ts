export const checkAuthentication = (): boolean => {
    const token = localStorage.getItem('token');
    return token != null;
}


export const saveToken = (token: string) => {
    localStorage.setItem('token', token);
}

export const clearToken = () => {
    localStorage.removeItem('token');
}