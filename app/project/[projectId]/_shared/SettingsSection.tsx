"use client"
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { RefreshDataContext } from '@/context/RefreshDataContext'
import { SettingsContext } from '@/context/SettingsContext'
import { THEME_NAME_LIST, THEMES } from '@/data/Themes'
import { ProjectType } from '@/type/types'
import axios from 'axios'
import { Camera, Loader, Loader2Icon, Share, Sparkles } from 'lucide-react'
import React, { useContext, useEffect, useState } from 'react'

type Props = {
    projectDetail: ProjectType | undefined
    screenDescription?: string | undefined
    takeScreenshot: any 
}

function SettingsSection({ projectDetail, screenDescription, takeScreenshot }: Props) {
    const [desiredtheme, setTheme] = useState('Color_Pallete_1')
    const [userProjectName, setUserProjectName] = useState(projectDetail?.projectName);
    const [newScreenInput, setNewScreenInput] = useState<string>();
    const { settingsDetails, setSettingDetails } = useContext(SettingsContext);
    const [loading, setLoading] = useState(false);
    const { refreshData, setRefreshData } = useContext(RefreshDataContext);
    const [loadingMessage, setLoadingMesage] = useState("loading");
    useEffect(() => {
        projectDetail && setUserProjectName(projectDetail?.projectName)
        setTheme(projectDetail?.theme as string)
    }, [projectDetail])

    const UpdateTheme = (theme: string) => {
        console.log(theme)
        setTheme(theme);
        setSettingDetails((prev: any) => ({
            ...prev,
            theme: theme
        }))
    }

    const GenerateNewScreen = async () => {
        try {
            setLoading(true);
            const result = await axios.post('/api/generate-config', {
                projectId: projectDetail?.projectId,
                projectName: projectDetail?.projectName,
                deviceType: projectDetail?.device,
                theme: projectDetail?.theme,
                oldScreenDescription: screenDescription
            });
            console.log(result.data);
            setRefreshData({ method: 'screenConfig', date: Date.now() })
            setLoading(false);
        }
        catch (e) {
            setLoading(false);
        }
    }

    return (
        <div className='w-107.5 h-[90vh] p-5 border-r'>
            <h2 className='font-bold text-lg'>Settings</h2>
            {loading && <div className='p-4 absolute bg-blue-200/95 border-blue-900 border rounded-xl left-1/2 top-20'>
                <h2 className='flex gap-2 items-center'><Loader2Icon className='animate-spin' />{loadingMessage}</h2>
            </div>}
            <div className='mt-4'>
                <h2 className='text-sm mb-1'>Project Name</h2>
                <Input placeholder='Project Name' value={userProjectName} onChange={(event) => {
                    setUserProjectName(event.target.value)
                    setSettingDetails((prev: any) => ({
                        ...prev,
                        userProjectName: userProjectName
                    }))
                }
                } />

            </div>
            <div className='mt-4'>
                <h2 className='text-sm mb-1'>Generate New Screen</h2>
                <Textarea placeholder='Enter Prompt to generate...' onChange={(event) => setNewScreenInput(event.target.value)} />
                <Button size={'sm'}
                    disabled={loading} className='mt-2 w-full' onClick={GenerateNewScreen}>
                    {loading ? <Loader2Icon className='animate-spin' /> : <Sparkles />}Generate</Button>
            </div>
            <div className='mt-4'>
                <h2 className='text-sm mb-1'>Themes</h2>
                <div className='h-50 overflow-auto'>
                    <div>
                        {THEME_NAME_LIST.map((theme, index) => (
                            <div key={index} className={`p-3 border rounded-xl mb-2 ${theme == desiredtheme && 'border-primary bg-primary/25'}`} onClick={() => UpdateTheme(theme)}>
                                <h2>{theme}</h2>
                                <div className='flex gap-4'>
                                    <div className={`h-4 w-4 rounded-full`} style={{ background: THEMES[theme].primary }} />
                                    <div className={`h-4 w-4 rounded-full`} style={{ background: THEMES[theme].secondary }} />
                                    <div className={`h-4 w-4 rounded-full`} style={{ background: THEMES[theme].accent }} />
                                    <div className={`h-4 w-4 rounded-full`} style={{ background: THEMES[theme].background }} />
                                    <div className={`h-4 w-4 rounded-full`} style={{ background: `linear-gradient(135deg,${THEMES[theme].background},${THEMES[theme].primary},${THEMES[theme].accent})` }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div className='mt-4'>
                <h2 className='text-sm mb-1'>More Options</h2>
                <div className='flex gap-3'>
                    <Button size={'sm'} variant={'secondary'} className='mt-2 cursor-pointer' onClick={()=>takeScreenshot()}><Camera />Take Screenshot</Button>
                </div>
            </div>
        </div>
    )
}

export default SettingsSection