import { Button } from '@/components/ui/button'
import { SettingsContext } from '@/context/SettingsContext';
import axios from 'axios';
import { Loader, Save } from 'lucide-react'
import Image from 'next/image'
import React, { useContext, useState } from 'react'
import { toast } from 'sonner';

function ProjectHeader() {
  const {settingsDetails, setSettingDetails}=useContext(SettingsContext);
  const[loading,setloading]=useState(false);

  const onSave=async()=>{
    try{
    setloading(true);
    const result=await axios.put('/api/project',{
      theme:settingsDetails?.theme,
      projectId:settingsDetails?.projectId,
      projectName:settingsDetails?.projectName

    })
    setloading(false);
    toast.success('Changes Saved Successfully')
  }
  catch (e){
    setloading(false);
    toast.error('Unable To Save Settings')
  }
  }
  return (
    <div className='flex items-center justify-between p-4 shadow'>
        <div className='flex gap-2 items-center'>
        <Image src={'/logo.png'} alt='logo' width={40} height={40}/>
        <h2 className='text-2xl font-extrabold text-[#68b4ec]'><span className='text-primary font-extrabold'>RASTER</span> AI</h2>
    </div>
    <Button onClick={onSave} disabled={loading}>{loading?<Loader className='animate-spin'/>:<Save/>}Save</Button>
    </div>
  )
}

export default ProjectHeader