"use client"
import React, { useState } from 'react'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {
    InputGroup,
    InputGroupAddon,
    InputGroupButton,
    InputGroupTextarea,
} from "@/components/ui/input-group"
import { Loader, PlaneIcon, Send } from 'lucide-react'
import { suggestions } from '@/data/constant'
import { useAuth, useUser } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'
import { randomUUID } from 'crypto'
import axios from 'axios'
import { toast } from 'sonner'
function Hero() {
    const [userInput,setUserInput] =useState<string>()
    const [deviceType,setDeviceType]=useState<string>('Website')
    const {user}=useUser();
    const route = useRouter();
    const [loading,setLoading]=useState(false);
    const onCreateProject=async()=>{
        if(!user)
        {
            route.push('/sign-in');
            return;
        }
        //New Project
        if(!userInput)
        {
            return;
        }
        setLoading(true);
        const projectId=crypto.randomUUID();
        const result = await axios.post('/api//project',{
            userInput:userInput,
            device:deviceType,
            projectId: projectId
        })
        if (result.data?.msg=='Projects Limit Exceeded Per User') {
            toast.error('Already Limit Reached of 20 Projects');
            setLoading(false);
            return;
        }
        console.log(result.data);
        setLoading(false);

        //Navigate Project Route
        route.push('/project/'+projectId);
    } 
    return (
        <div className='p-10 md:px-15 lg:px-40 xl:px-55 mt-10'>
            <h2 className='text-5xl font-extrabold text-[#68b4ec] text-center p-4'>Design High Quality <span className='text-primary font-extrabold'>Website and Mobile Application</span> Designs</h2>
            <h3 className='text-center font-extrabold text-lg'>Made Specially for Students</h3>
            <div className="mt-5 flex w-full gap-6 justify-center">
                <InputGroup className='max-w-xl bg-white z-10 rounded-2xl'>
                    <InputGroupTextarea
                        data-slot="input-group-control"
                        className="flex field-sizing-content min-h-24 w-full resize-none rounded-md bg-transparent px-3 py-2.5 text-base transition-[color,box-shadow] outline-none md:text-sm"
                        placeholder="Describe Your Idea..."
                        value={userInput}
                        onChange={(event)=>setUserInput(event.target?.value)}
                    />
                    <InputGroupAddon align="block-end">
                        <Select defaultValue='Website' onValueChange={(value)=>setDeviceType(value)}>
                            <SelectTrigger className="w-45">
                                <SelectValue placeholder="Type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Website">Website</SelectItem>
                                <SelectItem value="Mobile">Mobile App</SelectItem>
                            </SelectContent>
                        </Select>
                        <InputGroupButton className="ml-auto" 
                        disabled={loading}
                        size="sm" variant="default" onClick={()=>onCreateProject()}>
                            {loading?<Loader className='animate-spin'/>:<Send/>}
                            
                        </InputGroupButton>
                    </InputGroupAddon>
                </InputGroup>
            </div>
            <div className='mt-10 flex gap-5 justify-center'>
                {suggestions.map((suggestion,index)=>(
                    <div key={index} className='p-3 border rounded-2xl flex flex-col items-center bg-white z-10 cursor-pointer' onClick={()=>setUserInput(suggestion?.description)}>
                        <h2 className='text-lg'>{suggestion?.icon}</h2>
                        <h2 className='text-center line-clamp-2 text-sm'>{suggestion?.name} </h2>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Hero