import React, { useEffect, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
const App = () => {
  const [num,setNum]=useState(12);
  const [type,setType]=useState("linear");
  const [gradients,setGradients]=useState([])

  const getHexColorCode=()=>{
      const rgb=255*255*255;
      const random=Math.random()*rgb;
      const int=Math.floor(random)
      const hexcode=int.toString(16);
      const colorhex=hexcode.padEnd(6,'0');
      return `#${colorhex}`;
  }
  const generateGradient=()=>{
      const color=[]
      for(let i=0;i<num;i++){
        const color1=getHexColorCode();
        const color2=getHexColorCode();
        const degree=Math.floor(Math.random()*360);
        const degreeString=`${degree}deg`;
        if(type=='linear'){

          color.push({
            gradients:`linear-gradient(${degreeString},${color1},${color2})`,
            css:`background:linear-gradient(${degreeString},${color1},${color2})`

          })
        }else{
            color.push({
            gradients:`radial-gradient(circle,${color1},${color2})`,
            css:`background:radial-gradient(circle,${color1},${color2})`

          })

        }

      }
        setGradients(color)
    }
    const onCopy=(css)=>{
      navigator.clipboard.writeText(css);
      toast.success("Gradient code copied")
    }
  useEffect(()=>{
    generateGradient()

  },[num,type])
  return (
    <div className='min-h-screen py-12 bg-white'>
      <div className="w-9/12 mx-auto space-y-8">
      <div className='flex justify-between p-6 rounded-xl' style={
        {
          background:getHexColorCode()
        }
      }>

      <h1 className='text-3xl font-bold' >
        🎨Gradient Generator

      </h1>

      <div className='flex gap-4'>
       <input type="text" className='border borders-slate-300 rounded-lg w-[100px] p-2 bg-white' placeholder='12' onChange={(e)=>setNum(Number(e.target.value))} value={num} />

       <select value={type} className='border borders-slate-300 rounded-lg w-[100px] p-2 bg-white' onChange={(e)=>setType(e.target.value)}>
        <option value="linear">Linear</option>
        <option value="radial">radial</option>

       </select>
       <button className='px-16 py-2 font-medium text-white rounded bg-rose-500' onClick={()=>generateGradient()}>Generate</button>
      </div>

      </div>


      <div className='grid grid-cols-4 gap-4'>
          {
            gradients.map((item,index)=>(
              <div className='h-[180px] rounded-xl relative' key={index} style={{
            background:item.gradients
             }}>
            <button className='bg-black/50 hover:bg-black text-white rounded absolute bottom-3 right-3 text-[14px] py-1 px-2' onClick={()=>onCopy(item.css)}>COPY</button>

          </div>
            ))
          }



      </div>

      </div>
      <ToastContainer/>
    </div>
  )
}

export default App