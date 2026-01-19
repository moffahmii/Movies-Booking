import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { assets, dummyDateTimeData, dummyShowsData } from '../assets/assets'
import Loading from '../components/Loading'
import { ArrowRightIcon, ClockIcon } from 'lucide-react'
import isoTimeFormat from '../lib/IsoTimeFormat'
import BlurCircle from '../components/BlurCircle'
import toast from 'react-hot-toast'

export default function SeatLayout() {
  const gruopRows = [['A', 'B'], ['C', 'D'], ['E', 'F'], ['G', 'H'], ['H', 'J']]
  const { id, date } = useParams()
  const [selectedSeats, setSelectedSeats] = useState([])
  const [selectedTime, setSelectedTime] = useState(null)
  const [show, setShow] = useState(null)
  const navigate = useNavigate()

  const getShow = () => {
    const movie = dummyShowsData.find(show => show._id === id)
    if (movie) {
      setShow({
        movie,
        dateTime: dummyDateTimeData
      })
    }
  }

  const handleSeatClick = (seatId) => {
    if (!selectedTime) {
      return toast('Please select time first')
    }

    if (!selectedSeats.includes(seatId) && selectedSeats.length >= 4) {
      return toast('You can only select 4 seats max!')
    }

    setSelectedSeats(prev =>
      prev.includes(seatId)
        ? prev.filter(seat => seat !== seatId)
        : [...prev, seatId]
    )
  }


  const renderSeats = (row, count = 9) => (
    <div key={row} className='flex gap-2 mt-1'>
      <div className='flex flex-wrap items-center justify-center gap-2'>
        {Array.from({ length: count }, (_, i) => {
          const seatId = `${row}${i + 1}`;
          return (
            <button key={seatId} onClick={() => handleSeatClick(seatId)}
              className={`h-8 w-8 rounded border border-primary/60 cursor-pointer
              ${selectedSeats.includes(seatId) && 'bg-primary text-white'}`}>
              {seatId}
            </button>
          )
        })}
      </div>
    </div>
  )

  useEffect(() => {
    getShow()
  }, [id])

  if (!show) return <Loading />

  return (
    <div className='flex flex-col md:flex-row px-6 md:px-16 lg:px-40 my-30 md:pt-30'>
      {/* TIME */}
      <div className='w-60 bg-primary/10 border border-primary/10 rounded-lg py-10 h-max md:sticky md:top-30'>
        <p className='text-lg font-semibold px-6'>Available Timings</p>
        <div>
          {show.dateTime?.[date]?.map((item, index) => (
            <div
              key={item}
              onClick={() => setSelectedTime(item)}
              className={`flex items-center gap-2 w-max py-2 px-6 rounded-r-md cursor-pointer transition
              ${selectedTime?.time === item.time
                  ? 'bg-primary text-white'
                  : 'hover:bg-primary/20'
                }`}
            >
              <ClockIcon className='w-4 h-4' />
              <p className='text-sm'>{isoTimeFormat(item.time)}</p>
            </div>
          ))}
        </div>
      </div>
      {/* SEATS */}
      <div className='relative flex flex-col flex-1 items-center max-md:mt-16'>
        <BlurCircle top='-100px' left='-100px' />
        <BlurCircle bottom='0' right='0' />
        <h1 className='text-2xl font-semibold mb-4'>Select your seat</h1>
        <img src={assets.screenImage} alt="screen" />
        <p className='text-gray-400 text-sm mb-6'>SCREEN SIDE</p>
        <div className='flex flex-col items-center mt-10 text-xs text-gray-300'>
          <div className='grid grid-cols-2 md:grid-cols-1 gap-8 md:gap-2 mb-6'>
            {gruopRows[0].map(row => renderSeats(row))}
          </div>
          <div className='grid grid-cols-2 gap-11 mt-10'>
            {gruopRows.slice(1).map((group, index) => (
              <div key={index}>
                {group.map(row => renderSeats(row))}
              </div>
            ))}
          </div>
        </div>
        <button onClick={() => navigate('/my-bookings')}
          className='flex items-center gap-1 bg-primary hover:bg-primary-dul
          transition rounded-full font-medium cursor-pointer text-sm active:scale-90 mt-20 px-10 py-3'>
          Procced to checkout!
          <ArrowRightIcon strokeWidth={3} className='w-4 h-4' />
        </button>
      </div>
    </div>
  )
}
