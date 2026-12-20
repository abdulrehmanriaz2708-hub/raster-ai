"use client"
import { ProjectType } from '@/type/types'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import ProjectCard from './ProjectCard';
import { Skeleton } from '@/components/ui/skeleton';

function ProjectList() {
    const [projectList, setProjectlist] = useState<ProjectType[]>([]);
    const [loading, setLoading] = useState(false);
    useEffect(() => {
        GetProjectList();
    }, [])
    const GetProjectList = async () => {
        setLoading(true);
        const result = await axios.get('/api/project');
        console.log(result.data);
                setProjectlist(Array.isArray(result.data) ? result.data : []);
        setLoading(false);
    }
    return (
        <div className='px-10 md:px-24 lg:px-44 xl:px-56'>
            <h2 className='text-xl font-extrabold'>
                My Projects
            </h2>
            {!loading && projectList?.length == 0 && <div className='p-6 border border-dashed rounded-2xl'>
                <h2 className='text-center'>No Projects Available
                </h2></div>}
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4'>
                                {!loading ? projectList?.map((project) => (
                    <ProjectCard key={project.projectId} project={project} />
                )) :
                    [1, 2, 3, 4, 5].map((item) => (
                        <div key={item}>
                            <Skeleton className='w-full h-50 rounded-2xl' />
                            <Skeleton className='mt-3 w-full h-6' />
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default ProjectList