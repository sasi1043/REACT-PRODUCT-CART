import React, { createContext, useContext, useState } from 'react'

    //createContext()-- pre defined function in javascript used to hold the data
    //authentication context - user defined  variable that stores in box
    const AuthContext=createContext();
    

    //Authprovider = person who fills the box and let others to use
    export function AuthProvider({children}){
        const [user,setUser]=useState(null);  //when nobody logged-- in it is null

        const login =(name)=>setUser(name);//login (name)- put user's name inside the box

        //logout clears the users name from the box

        const logout =()=>setUser(null);
          return (
    <div>
      <AuthContext.Provider value={{user,login,logout}}>
        {children}
      </AuthContext.Provider>
    </div>
  )
}
export function useAuth(){
    return useContext(AuthContext);
}
     




