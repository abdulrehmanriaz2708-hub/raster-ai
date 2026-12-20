"use client"
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { UserDetailContext } from '@/context/UserDetailContext';
import { SettingsContext } from '@/context/SettingsContext';
import { RefreshDataContext } from '@/context/RefreshDataContext';

function Provider({ children }: { children: React.ReactNode }) {
  const [userDetail, setUserDetail] = useState(null)
  const [settingsDetails, setSettingDetails] = useState();
  const [refreshData,setRefreshData]=useState();
  useEffect(() => {
    CreateNewUser();
  }, [])
  const CreateNewUser = async () => {
    const result = await axios.post('/api/user', {});
    console.log(result.data);
    setUserDetail(result?.data);
  }
  return (

    <UserDetailContext.Provider value={{ userDetail, setUserDetail }}>
      <SettingsContext.Provider value={{ settingsDetails, setSettingDetails }}>
        <RefreshDataContext.Provider value={{refreshData,setRefreshData}}>
        <div>
          {children}
        </div>
        </RefreshDataContext.Provider>
      </SettingsContext.Provider>
    </UserDetailContext.Provider>

  )
}

export default Provider