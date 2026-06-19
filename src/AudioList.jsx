import React, { useEffect, useState, useRef } from 'react'
import { supabase } from './supabaseClient'

export default function AudioList(){
  const [audios, setAudios] = useState([])
  const currentAudioRef = useRef(null)
  const [playingId, setPlayingId] = useState(null)

  useEffect(()=> {
    const fetch = async () => {
      const { data, error } = await supabase.from('audios').select('*').order('id', { ascending: false })
      if (error) console.error(error)
      else setAudios(data || [])
    }
    fetch()
    return () => { if (currentAudioRef.current) currentAudioRef.current.pause() }
  }, [])

  const handlePlay = (a) => {
    if (currentAudioRef.current) {
      currentAudioRef.current.pause()
      currentAudioRef.current = null
      setPlayingId(null)
    }
    const audio = new Audio(a.url)
    currentAudioRef.current = audio
    setPlayingId(a.id)
    audio.play().catch(console.error)
    audio.onended = () => {
      setPlayingId(null)
      currentAudioRef.current = null
    }
  }

  return (
    <div className="audio-grid">
      {audios.map(a=>(
        <div key={a.id} className="audio-item">
          <button
            className={`play-circle ${playingId===a.id ? 'playing' : ''}`}
            onClick={()=>handlePlay(a)}
            aria-label={`Play ${a.filename}`}
          ></button>
          <div className="audio-name">{a.filename}</div>
        </div>
      ))}
    </div>
  )
}
