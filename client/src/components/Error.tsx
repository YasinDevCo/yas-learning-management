import { Bomb  } from 'lucide-react'
import React from 'react'

const Error = () => {
    return (
        <div className='fixed inset-0 flex gap-2 items-center justify-center'>
            <Bomb  className=' w-6 h-6 animate-spin  text-red-500' />
            <span className='text-sm font-medium  text-red-500'>مشکلی پیش امده لطفا بعدا تلاش کنید</span>
        </div>
    )
}

export default Error
