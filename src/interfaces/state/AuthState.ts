interface AuthState{
    token: string | null
    national_id: string | null
    loading: boolean
    error: string | null
}

export default AuthState