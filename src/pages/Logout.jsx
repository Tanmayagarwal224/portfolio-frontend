import { useEffect } from "react"
import { Navigate } from "react-router-dom";
import { useAuth } from "../store/auth";

export const Logout=()=>{
    const {LogoutUser}=useAuth();
    useEffect(()=>{
       LogoutUser();  // this function is used at here but make in the auth.jsx file and we get this function from auth.jsx file
    },[LogoutUser]);

    return <Navigate to="/login"/>;
}

//practice code
/*
import {useAuth} from '../store/auth'

const {LogoutUser}=useAuth();

useEffect(()=>{
     LogoutUser();
    },[Logoutuser])

*/