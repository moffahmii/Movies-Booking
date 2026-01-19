import React, { useState } from 'react';
import { dummyTrailers } from '../assets/assets';
import { PlayCircleIcon } from 'lucide-react';
import BlurCircle from './BlurCircle';

export default function TrailersSection() {
    const [currentTrailer, setCurrentTrailer] = useState(dummyTrailers[0]);

    return (
        <div className="px-6 md:px-16 lg:px-24 xl:px-44 py-20 overflow-hidden">
            <p className="text-gray-300 font-medium text-lg max-w-240 mx-auto">Trailer</p>
            {/* الفيديو الكبير */}
            <div className="relative mx-auto max-w-full" style={{ paddingTop: '56.25%' }}>
                <BlurCircle top="-100px" right="-100px" />
                <iframe
                    src={currentTrailer.videoUrl.replace('watch?v=', 'embed/')}
                    title="Trailer"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        border: 0,
                    }}
                />
            </div>
            {/* قائمة التريلرات */}
            <div className="grid grid-cols-4 gap-4 md:gap-8 mt-8 max-w-3xl mx-auto">
                {dummyTrailers.map((trailer) => (
                    <div
                        key={trailer.image}
                        className="relative cursor-pointer max-md:h-60 md:max-h-60 transition duration-300 hover:opacity-50 hover:-translate-y-1"
                        onClick={() => setCurrentTrailer(trailer)}
                    >
                        <img
                            src={trailer.image}
                            alt="trailer"
                            className="rounded-lg w-full h-full object-cover brightness-75"
                        />
                        <PlayCircleIcon
                            strokeWidth={1.6}
                            className="absolute top-1/2 left-1/2 w-5 md:w-8 h-5 md:h-12 transform -translate-x-1/2 -translate-y-1/2 text-white"
                        />
                    </div>
                ))}
            </div>
        </div>
    );
}
