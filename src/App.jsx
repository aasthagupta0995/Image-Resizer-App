import React from 'react'

const App = () => {
  const [photo, setPhoto] = React.useState('./sample.jpg')
  const [result, setResult] = React.useState('')
  const [form ,setForm] = React.useState({
    width: '',
    height: ''
  })

  const handlePhoto = (e) => {
    const file = e.target.files[0]
    if (file) {
     const url = URL.createObjectURL(file)
    setPhoto(url)
    }
  }
 
  const handleSubmit = (e) => {
    e.preventDefault()
    const canvas = document.createElement('canvas')
    canvas.width = Number(form.width)
    canvas.height = Number(form.height)
    canvas.getContext('2d').drawImage(document.querySelector('img'), 0, 0, canvas.width, canvas.height)
    canvas.toBlob((blob) => {
      const url = URL.createObjectURL(blob)
      // setPhoto(url)
      setResult(url)

    })

   
  }

  const handleChange = (e) => {
  const input = e.target
  const name = input.name
  const value = input.value
  console.log(name, value)
  setForm({
    ...form,
    [name]: Number(value)
  })
  }

  return (
    <>
      <div className='bg-gray-200 min-h-screen py-12'>
        <div className='mx-auto w-10/12 bg-white rounded-xl p-8 grid grid-cols-2 gap-6 '>
          <div className='space-y-6'>
            <h1 className='text-black text-center text-2xl font-bold mb-6'>Image Resizer</h1>
            <div className='relative h-[480px]  rounded-lg p-4'>
              <img src={photo || '/sample.jpg'} className='rounded-lg w-full h-full object-contain' />
              <input type='file' accept='image/*' onChange={handlePhoto}  className='opacity-0 absolute top-0 left-0 w-full h-full mt-4 w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-500 file:text-white hover:file:bg-blue-600' />
            </div>

            <form className='space-y-4 flex gap-4' onSubmit={handleSubmit}>
              <input name='width' disabled={!photo} type='number' onChange={handleChange} required className='w-full px-4 py-2 border rounded-lg' placeholder='width' />
              <input name='height' disabled={!photo} type='number' onChange={handleChange} required className='w-full px-4 py-2 border rounded-lg' placeholder='height' />
              <button disabled={!photo} className='px-4 py-2 bg-blue-500 text-white rounded-lg'>Resize</button>
            </form>
          </div>
          <div className='space-y-6'>
            <h1 className='text-black text-center text-2xl font-bold mb-6'>Result </h1>
             <div className='relative h-[480px]  rounded-lg p-4'>
              <img src={result || '/sample.jpg'} className='rounded-lg w-full h-full object-contain' />
            </div>
          </div>

        </div>
      </div>

    </>
  )
}
export default App