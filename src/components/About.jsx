import React, {useContext, useEffect}from 'react'
import NoteContext from '../contextapi/noteContext'

export default function About() {
    const a = useContext(NoteContext);
    useEffect(()=>{
        a.update();
    },[]);
  return (
    <div>About {a.state.name} and class: {a.state.class}</div>
  )
}
