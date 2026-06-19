import React, { useState } from 'react'
import { supabase } from './supabaseClient'

export default function UploadForm(){
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!file) return
    setLoading(true)
    const filename = `${Date.now()}_${file.name}`
    const { error: uploadError } = await supabase.storage.from('audios').upload(filename, file)
    if (uploadError) {
      alert(uploadError.message)
    } else {
      const url = `${import.meta.env.VITE_SUPABASE_URL}/storage/v1/object/public/audios/${encodeURIComponent(filename)}`
      const { error: insertError } = await supabase.from('audios').insert([{ filename, url }])
      if (insertError) alert(insertError.message)
      else {
        alert('Enviado com sucesso')
        setFile(null)
        window.location.reload()
      }
    }
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit}>
      <input type="file" accept="audio/*" onChange={e=>setFile(e.target.files[0])} />
      <button type="submit" disabled={loading}>{loading ? 'Enviando...' : 'Enviar'}</button>
    </form>
  )
}
