import React from 'react'
import UploadForm from './UploadForm.jsx'
import AudioList from './AudioList.jsx'

export default function App(){
  return (
    <div className="app">
      <h1>Museu de Audios</h1>
      <UploadForm />
      <AudioList />
    </div>
  )
}
