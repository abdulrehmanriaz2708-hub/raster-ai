import { ProjectType } from '@/type/types'
import Image from 'next/image'
import Link from 'next/link'

type Props={
    project:ProjectType
}
function ProjectCard({project}:Props) {
  return (
    <Link href={'/project/'+project?.projectId}>
    <div className='rounded-2xl p-4'>
        {project?.screenshot ? (
          <Image src={project.screenshot} alt={project?.projectName ?? 'Project preview'} width={300} height={300}
          className='rounded-xl object-contain h-50 w-full bg-black'/>
        ) : (
          <div className='rounded-xl h-50 w-full bg-black/80 flex items-center justify-center text-sm text-gray-300'>
            No preview yet
          </div>
        )}
        <div>
            <h2>{project?.projectName ?? 'Untitled project'}</h2>
            <p className='text-sm text-gray-300'>{project.createdAt}</p>
        </div> 
    </div>
    </Link>
  )
}

export default ProjectCard