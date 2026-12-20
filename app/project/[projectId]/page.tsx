"use client"
import React, { useContext, useEffect, useState } from 'react'
import ProjectHeader from './_shared/ProjectHeader'
import SettingsSection from './_shared/SettingsSection'
import axios from 'axios'
import { useParams } from 'next/navigation'
import { ProjectType, ScreenConfig } from '@/type/types'
import { Loader2Icon } from 'lucide-react'
import Canvas from './_shared/Canvas'
import { SettingsContext } from '@/context/SettingsContext'
import { RefreshDataContext } from '@/context/RefreshDataContext'

function ProjectCanvasPlayground() {
  const { projectId } = useParams();
  const [projectDetail, setProjectDetail] = useState<ProjectType>();
  const [screenConfigOriginal, setScreenConfigOriginal] = useState<ScreenConfig[]>([]);
  const [screenConfig, setScreenConfig] = useState<ScreenConfig[]>([]);
  const { settingsDetails, setSettingDetails } = useContext(SettingsContext);
  const [loading, setloading] = useState(true);
  const { refreshData, setRefreshData } = useContext(RefreshDataContext);
  const [loadingMessage, setLoadingMesage] = useState('Loading')
  const [takeScreenshot,setTakeScreenshot]=useState<any>();
  useEffect(() => {
    projectId && GetProjectDetail();
  }, [projectId])

  useEffect(() => {
    if (refreshData?.method == 'screenConfig') {
      GetProjectDetail();
    }
  }, [refreshData])
  const GetProjectDetail = async () => {
    setloading(true);
    setLoadingMesage('Getting Project Details...')
    const result = await axios.get('/api/project?projectId=' + projectId)
    console.log(result.data)
    setProjectDetail(result?.data?.projectDetail);
    setScreenConfigOriginal(result?.data?.screenConfig)
    setScreenConfig(result?.data?.screenConfig)
    setSettingDetails(result?.data?.projectDetail);
    setloading(false);
  }

  useEffect(() => {
    if (projectDetail && screenConfigOriginal && screenConfig.length == 0) {

      generateScreenConfig();
    }
    else if (projectDetail && screenConfigOriginal) {
      GenerateScreenUIUX();
    }
  }, [projectDetail && screenConfig])

  const generateScreenConfig = async () => {
    setloading(true);
    setLoadingMesage('Generating Screen Config..');
    const result = await axios.post('/api/generate-config', {
      projectId: projectId,
      deviceType: projectDetail?.device,
      userInput: projectDetail?.userInput
    })
    console.log(result.data);
    GetProjectDetail();
    setloading(false);
  }
  const GenerateScreenUIUX = async () => {
    setloading(true);
    for (let index = 0; index < screenConfig?.length; index++) {
      const screen = screenConfig[index];
      if (screen?.code) {
        continue;
      }
      setLoadingMesage('Generating Screen ')
      const result = await axios.post('/api/generate-screen-ui', {
        projectId,
        screenId: screen?.screenId,
        screenName: screen?.screenName,
        purpose: screen?.purpose,
        screenDescription: screen?.screenDescription

      });
      setScreenConfig(prev => prev.map((item, i) => (i === index ? result.data : item)))
    }
    setloading(false);
    
  }
  return (
    <div>
      <ProjectHeader />
      <div className='flex gap-5'>
        {loading && <div className='p-4 absolute bg-blue-200/95 border-blue-900 border rounded-xl left-1/2 top-20'>
          <h2 className='flex gap-2 items-center'><Loader2Icon className='animate-spin' />{loadingMessage}</h2>
        </div>}
        {/*setting*/}
        <SettingsSection projectDetail={projectDetail} 
        screenDescription={screenConfig[0]?.screenDescription} takeScreenshot={()=>setTakeScreenshot(Date.now())}/>
        {/*canvas*/}
        <Canvas projectDetail={projectDetail} screenConfig={screenConfig} takeScreenshot={takeScreenshot}/>
      </div>
    </div>
  )
}

export default ProjectCanvasPlayground