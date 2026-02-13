import { useState } from 'react';
import './App.css'

function App() {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);

  const handleAnswerClick = (answer: string) => {
    setSelectedAnswer(answer);
  }

  return (
    <div className='w-screen h-screen bg-amber-50 flex items-center justify-center'>
      <div className='max-w-2xl w-full bg-red-300 h-screen p-6'>
        {!selectedAnswer ? (
          <div className='w-full h-full bg-amber-50 rounded-lg flex flex-col items-center pt-[50%]'>
            <h1 className='text-4xl font-bold text-black text-center'>Budeš moje Valentýnka?</h1>
            <div className='grid grid-cols-2 grid-rows-2 gap-10 gap-y-5 pt-20'>
              <div className='flex items-center justify-start gap-2 text-black text-4xl border border-black rounded-lg px-3 py-1.5 cursor-pointer hover:border-red-300 transition-all duration-200' onClick={() => handleAnswerClick('A')}>
                <p className='border-r border-black rounded-4xl pr-1'>A</p>
                <p className='w-full text-center pr-4'>Ano</p>
              </div>
              <div className='flex items-center justify-start gap-2 text-black text-4xl border border-black rounded-lg px-3 py-1.5 cursor-pointer hover:border-red-300 transition-all duration-200' onClick={() => handleAnswerClick('B')}>
                <p className='border-r border-black rounded-4xl pr-1'>B</p>
                <p className='w-full text-center pr-4'>Určitě</p>
              </div>
              <div className='flex items-center justify-start gap-2 text-black text-4xl border border-black rounded-lg px-3 py-1.5 cursor-pointer hover:border-red-300 transition-all duration-200' onClick={() => handleAnswerClick('C')}>
                <p className='border-r border-black rounded-4xl pr-1'>C</p>
                <p className='w-full text-center pr-4'>B</p>
              </div>
              <div className='flex items-center justify-start gap-2 text-black text-4xl border border-black rounded-lg px-3 py-1.5 cursor-pointer hover:border-red-300 transition-all duration-200' onClick={() => handleAnswerClick('D')}>
                <p className='border-r border-black rounded-4xl pr-1'>D</p>
                <p className='w-full text-center pr-4'>C</p>
              </div>
            </div>
          </div>
        ) : (
          <div className='w-full h-full bg-amber-50 rounded-lg flex flex-col items-center pt-[25%]'>
            <h1 className='text-4xl font-bold text-black text-center'>Správná odpověď, hihi</h1>
            <img src={'./me.png'} />
            <p className='text-5xl font-bold text-black text-center pt-10'>Miluju tě!</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
