import React from 'react'
import Navbar from '../Navbar/Navbar'

export default function page() {
  return (
    
    <>
        <section className='min-h-screen  bg-gradient-to-br from-[#ffffff] via-[#C9D6F5] to-[#ffffff] pb-15 pt-5 '>
            <div className=''>
                <Navbar />
            </div>
            <header className='my-4'>
        
          
          <div className=' flex justify-center items-center w-fit mx-auto' >
            <h2 className='text-3xl font-bold text-center mt-4 relative  mb-5 mx-3'>مرحباً بك في</h2>
            <img src="./Speed flow.png" className='w-50' alt="" />

          </div>
            
            <svg width="470" height="34" viewBox="0 0 487 34" fill="none" xmlns="http://www.w3.org/2000/svg" className='md:w-[470px] w-[190px] mx-auto mt-3'>
<path d="M4 30C73.6307 10.3798 266.914 -17.0885 483 30" stroke="#537FE7" stroke-width="8" stroke-linecap="round"/>
</svg>

          

      </header>
      <p className='md:w-[27%] text-center mx-auto my-6 text-gray-500'>
        سواء كان لديك سؤال، أو تحتاج إلى دعم، أو ترغب في اكتشاف كيف يمكن
 لـ SpeedFlow أن يساعدك بحلول الذكاء الاصطناعي  فريقنا هنا لخدمتك.
      </p>
      <div className='w-[80%]   flex mx-auto flex-wrap justify-around items-center '>
        <div className=' w-full md:w-[50%] my-2  md:hidden block'>
            <h2 className='text-2xl font-semibold '>ارسل لنا رسالتك</h2>
            <form action="" className='my-3'>
                <div className='my-3'>
                    <label htmlFor="name">الاسم</label>
                    <input type="text" id='name' placeholder='الاسم بالكامل' className='w-full border-1 bg-white border-gray-400 py-2 md:mx-2 rounded-xl mt-1 placeholder:pr-2 ' /> 
                </div>
                <div className='my-3'>
                    <label htmlFor="email">البريد الالكتروني </label>
                    <input type="email" id='email' placeholder=' your@email.com' className='w-full bg-white border-gray-400 border-1 py-2 md:mx-2 rounded-xl mt-1 placeholder:pr-2 ' /> 
                </div>
                <div className='my-3'>
                    <label htmlFor="phone"> رقم الهاتف </label>
                    <input type="tel" id='phone' placeholder='رقم الهاتف' className='bg-white border-gray-400  w-full border-1 py-2 md:mx-2 rounded-xl mt-1 placeholder:pr-2  placeholder: placeholder:text-end ' /> 
                </div>
                <div className='my-3'>
                    <label htmlFor="messege">نص الرساله</label>
                    <textarea name="" placeholder='اكتب حول ما تريد معرفته.....' className= 'placeholder:pr-2 placeholder: pt-1 rounded-xl bg-white border-gray-400 block w-full h-30' id="messege"></textarea>
                </div>
                <button className='my-3 text-center w-full bg-blue-500 text-white  py-2 rounded-xl'>ارسال</button>
            </form>

        </div>
        <div className='p-3 pl-7 bg-white md:w-[35%] w-full rounded-2xl  ' dir='ltr'>
            <h4 className='font-semiboldbold'>Contact Information</h4>
            <div className="flex items-center mt-7 my-5">
                <img src="./email.svg" className='-translate-x-2 -translate-y-2' alt="" />
                <div className='flex flex-col'>
                    <h5>Email</h5>
                    <p className='text-gray-500'>contact@voltstack.ai</p>
                </div>
            </div>
            <div className="flex items-center">
                <img src="./phone.svg" className='-translate-x-2 -translate-y-2' alt="" />
                <div className='flex flex-col'>
                    <h5>Phone</h5>
                    <p className='text-gray-500'>+1 (555) 123-4567</p>
                </div>
            </div>
             <div className="flex mt-4 items-start">
                <img src="./location.svg" className='-translate-x-2  ' alt="" />
                <div className='flex flex-col'>
                    <h5>location</h5>
                    <p className='text-gray-500'>123 AI Avenue</p>
                    <p className='text-gray-500'>Tech District</p>
                    <p className='text-gray-500'>San Francisco, CA 94105</p>
                </div>
                
            </div>
            <div className=' my-4 w-fit flex flex-col'>
                <span>Follow us on social media</span>
                <div className=' flex justify-between mt-5
                '>
                    <img src="./in.svg" alt="" />
                    <img src="./tw.svg" alt="" />
                    <img src="./git.svg" alt="" />
                    <img src="./m.svg" alt="" />

                </div>
                
            </div>
        </div>
        <div className=' w-full md:w-[50%] my-2  hidden md:block'>
            <h2 className='text-2xl font-semibold '>ارسل لنا رسالتك</h2>
            <form action="" className='my-3'>
                <div className='my-3'>
                    <label htmlFor="name">الاسم</label>
                    <input type="text" id='name' placeholder='الاسم بالكامل' className='w-full border-1 bg-white border-gray-400 py-2 mx-2 rounded-xl mt-1 placeholder:pr-2 ' /> 
                </div>
                <div className='my-3'>
                    <label htmlFor="email">البريد الالكتروني </label>
                    <input type="email" id='email' placeholder=' your@email.com' className='w-full bg-white border-gray-400 border-1 py-2 mx-2 rounded-xl mt-1 placeholder:pr-2 ' /> 
                </div>
                <div className='my-3'>
                    <label htmlFor="phone"> رقم الهاتف </label>
                    <input type="tel" id='phone' placeholder='رقم الهاتف' className='bg-white border-gray-400  w-full border-1 py-2 mx-2 rounded-xl mt-1 placeholder:pr-2  placeholder: placeholder:text-end ' /> 
                </div>
                <div className='my-3'>
                    <label htmlFor="messege">نص الرساله</label>
                    <textarea name="" placeholder='اكتب حول ما تريد معرفته.....' className= 'placeholder:pr-2 placeholder: pt-1 rounded-xl bg-white border-gray-400 block w-full h-30' id="messege"></textarea>
                </div>
                <button className='my-3 text-center w-full bg-blue-500 text-white  py-2 rounded-xl'>ارسال</button>
            </form>

        </div>
      </div>
        </section>
    </>
  )
}
