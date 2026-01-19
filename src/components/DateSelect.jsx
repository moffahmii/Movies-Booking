import React, { useState } from 'react'
import BlurCircle from './BlurCircle'
import { ChevronLeftIcon, ChevronRight, ChevronRightIcon } from 'lucide-react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'

export default function DateSelect({ dateTime, id }) {

    const navigate = useNavigate()
    const [isSelected, setIsSelected] = useState(null)
    const bookHandler = () => {
        if (!isSelected) {
            return toast('Please select a date')
        }
        navigate(`/movies/${id}/${isSelected}`)
        scrollTo(0, 0)
    }
    return <>

        <div className='pt-30' id='dateselect'>
            <div className='flex flex-col md:flex-row items-center justify-between gap-10
            relative p-8 bg-primary/10 border border-primary/10 rounded-lg'>
                <BlurCircle top='-100px' left='-100px' />
                <BlurCircle top='100px' right='0' />
                <div>
                    <div className='flex items-center gap-6 text-sm mt-5'>
                        <p className='text-lg font-semibold'>Choose Date</p>
                        <ChevronLeftIcon width={28} />
                        <span className='grid grid-cols-3 md:flex flex-wrap md:max-w-lg gap-4'>
                            {Object.keys(dateTime).map((date) => (
                                <button onClick={() => setIsSelected(date)} className={`flex flex-col items-center justify-center h-14
                            aspect-square rounded cursor-pointer w-14 
                            ${isSelected == date ? 'bg-primary text-white' : 'border border-primary/70'}`} >
                                    <span>{new Date(date).getDate()}</span>
                                    <span>{new Date(date).toLocaleDateString('en-US',
                                        { month: 'short' }
                                    )}</span>
                                </button>
                            ))}
                        </span>
                        <ChevronRightIcon width={28} />
                    </div>
                </div>
                <button onClick={bookHandler} className='bg-primary text-white px-8 py-2 mt-6 rounded hover:bg-primary/90
                transition-all cursor-pointer'>
                    Book Now
                </button>
            </div>
        </div>
    </>
}
