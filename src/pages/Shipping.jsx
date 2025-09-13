import React,{useState} from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { Link, useLocation } from 'react-router-dom';
import { IoIosArrowForward } from "react-icons/io";


const Shipping = () => {

    const [res, setRes] = useState(false);
    const card_products = [1]

    const [state, setState] = useState({
        name: '',
        address: '',
        phone:'',
        post:'',
        state:'',
        city:'',
        area:''
    })

    const inputHandle = (e) => {
        setState({
            ...state,
            [e.target.name]: e.target.value
        })
    }

    const save = (e) => {
        e.preventDefault()
        const  {name, address, phone, post , state1, city, area} = state;
        if( name && address && phone && post && state && city && area) {
            setRes(true)
        }
    }






  return (
    <div>
            <Header/>

      
               <section className="bg-[url('http://localhost:5173/images/banner/shop.gif')] 
                 w-[100%] h-[250px] mt-6 bg-cover bg-no-repeat relative bg-left">

                    <div className='absolute left-0 top-0 w-full h-full bg-[#242222a]'>
                      <div className='w-[85%] md:w-[80%] sm:w-[90%] lg:w-[90%] h-full
                               mx-auto'>
                                <div className='flex flex-col justify-center gap-1 items-center
                                h-full w-full text-white'>
                                  <h2 className='text-3xl font-bold'>Card Page</h2>
                                  <div className='flex jutify-center items-center gap-2 text-2xl w-full'>
                                    <Link to='/'>Home</Link>
                                    <span className='pt-1'>
                                      <IoIosArrowForward />
                                    </span>

                                    <span>Shipping</span>

                                  </div>
                                </div>

                      </div>


                    </div>

        </section>

        <section className='bg-[#eeeeee]'>
            <div className='w-[85%] lg:w-[90%] md:w-[90%] sm:w-[90%] mx-auto py-16'>
                <div className='w-full flex flex-row'>
                    <div className='w-[67%] md: w-full'>
                        <div className='flex flex-col gap-3'>
                            <div className='bg-white w-[100%]   p-6 shadow-sm rounded-md'>
                                <h2 className='text-slate-600 font-bold pb-3'>Shipping Information</h2>



                                {
                                    !res && <>
                                    
                                <form onSubmit={save}>
                                    <div className='flex md:flex-row md:gap-2 w-full gap-5 text-slate-600'>
                                        <div className='flex flex-col gap-1 mb-2 w-[50%]'>
                                            <label htmlFor="name">Name</label>
                                            <input onChange={inputHandle} value={state.name} type="text" className='w-full px-3 py-2 border border-slate-200
                                            outline-none focus:border-green-500 rounded-md' name='name' id='name'
                                            placeholder='Name' />

                                        </div>
                                        <div className='flex flex-col gap-1 mb-2 w-[50%]'>
                                            <label htmlFor="address">Address</label>
                                            <input onChange={inputHandle} value={state.address} type="text" className='w-full px-3 py-2 border border-slate-200
                                            outline-none focus:border-green-500 rounded-md' name='address' id='address'
                                            placeholder='Address' />

                                        </div>

                                    </div>
                                    <div className='flex md:flex-row md:gap-2 w-full gap-5 text-slate-600'>
                                        <div className='flex flex-col gap-1 mb-2 w-[50%]'>
                                            <label htmlFor="phone">Phone</label>
                                            <input onChange={inputHandle} value={state.phone} type="text" className='w-full px-3 py-2 border border-slate-200
                                            outline-none focus:border-green-500 rounded-md' name='phone' id='phone'
                                            placeholder='Phone' />

                                        </div>
                                        <div className='flex flex-col gap-1 mb-2 w-[50%]'>
                                            <label htmlFor="post">post</label>
                                            <input onChange={inputHandle} value={state.post} type="text" className='w-full px-3 py-2 border border-slate-200
                                            outline-none focus:border-green-500 rounded-md' name='post' id='post'
                                            placeholder='Post' />

                                        </div>

                                    </div>

                                    <div className='flex md:flex-row md:gap-2 w-full gap-5 text-slate-600'>
                                        <div className='flex flex-col gap-1 mb-2 w-[50%]'>
                                            <label htmlFor="state1">State</label>
                                            <input onChange={inputHandle} value={state.state1} type="text" className='w-full px-3 py-2 border border-slate-200
                                            outline-none focus:border-green-500 rounded-md' name='state1' id='state1'
                                            placeholder='State' />

                                        </div>
                                        <div className='flex flex-col gap-1 mb-2 w-[50%]'>
                                            <label htmlFor="city">City</label>
                                            <input onChange={inputHandle} value={state.city} type="text" className='w-full px-3 py-2 border border-slate-200
                                            outline-none focus:border-green-500 rounded-md' name='city' id='city'
                                            placeholder='City' />

                                        </div>

                                    </div>
                                    <div className='flex md:flex-row md:gap-2 w-full gap-5 text-slate-600'>
                                        <div className='flex flex-col gap-1 mb-2 w-[50%]'>
                                            <label htmlFor="area">Area</label>
                                            <input onChange={inputHandle} value={state.area} type="text" className='w-full px-3 py-2 border border-slate-200
                                            outline-none focus:border-green-500 rounded-md' name='area' id='area'
                                            placeholder='Area' />

                                        </div>
                                        <div className='flex flex-col mt-8 gap-1 mb-2 w-[50%]'>
                                            <button className='px-3 py-[6px] rounded-sm 
                                              hover:shadow-green-500/50 hover:shadow-lg bg-green-500 
                                              text-white '>Save Changes</button>

                                        </div>

                                    </div>

                                </form>

                      
                                    

                                    
                                    
                                    </>

                                    
                                }

                                {

                                    res && <div className='flex flex-row gap-1'>
                                    <h2 className='text-slate-600 font-semibold pb-2'>Deliver to {state.name}</h2>
                                    <p>
                                        <span className='bg-blue-200 text-blue-800 text-sm font-medium mr-2
                                        px-2 py-1 rounded'>Home</span>
                                        <span>{state.phone}{state.state1} {state.address}{state.city}
                                            {state.area}
                                        </span>
                                        <span onClick={() => setRes(false)} 
                                         className='text-indigo-500 cursor-pointer'>Change</span>
                                    </p>
                                    <p className='text-slate-600 text-sm'>Email to rahul@gmail.com</p>

                                </div>
                                }






                            </div>

                            {
                                        card_products.map((p,i) => 
                                        <div className='flex bg-white p-4 flex-wrap gap-2 w-[100%]'>
                                            <div className='flex justify-start items-center'>
                                                <h2 className='text-md text-slate-600 font-bold'>Easy Shop</h2>

                                            </div>

                                            {
                                                [1,1].map((p,i) => <div className='w-full flex flex-wrap'>
                                                    <div className='flex sm:w-full gap-2 w-7/12'>
                                                        <div className='flex gap-2 justify-start items-center'>
                                                            <img className='w-[80px] h-[80px]' src={`http://localhost:5173/images/products/${i+1}.webp`}/>
                                                            <div className='pr-4 text-slate-600'>
                                                                <h2 className='text-md font-semibold'>Product Name</h2>
                                                                <span className='text-sm'>Brand:Jara</span>

                                                            </div>

                                                        </div>

                                    <div className='flex pl-50 justify-center  w-5/12 sm:w-full   sm:mt-3 ' >
                                            <div className='pl-4 sm:pl-0'>
                                                <h2 className='text-lg text-orange-500'>$233</h2>
                                                <p className='line-through'>$233</p>
                                                <p>-15%</p>
                                                

                                            </div>

                                            <div className='flex   pl-60  flex-col  '>
                                                <div className='flex bg-slate-200 my-2 h-[30px]
                                                justify-center items-center text-xl'>
                                                    <div className='px-3 cursor-pointer'>-</div>
                                                    <div className='px-3 '>2</div>
                                                    <div className='px-3 cursor-pointer'>+</div>


                                                </div>

                                                <button className='px-10 py-[3px] bg-red-500 text-white '>Delete</button>

                                            </div>

                                    </div>
                                                    </div>


                                                </div>
                                                )
                                            }

                                        </div>
                                        )
                                    }

                        </div>

               

                    </div>
                                                             
                      <div className='w-full h-full'>
                    <div className='pl-3 w-[100%]  md:mt-5'>
                        
                            <div className='bg-white p-3 
                            text-slate-600 flex flex-col  '>
                                <h2 className='text-xl font-bold'>Order Summery</h2>
                                <div className='flex justify-between items-center pt-4'>
                                    <span>Items Total (5)</span>
                                    <span>$343</span>

                                </div>
                                <div className='flex justify-between items-center pt-4'>
                                    <span>Delivery Fee</span>
                                    <span>$40</span>

                                </div>
                                <div className='flex justify-between items-center pt-4'>
                                    <span>Total Payment </span>
                                    <span>$450</span>

                                </div>
                              

                                 <div className='flex justify-between items-center pt-4'>
                                    <span>Total</span>
                                    <span className='text-lg text-[#059473]'>$490</span>

                                </div>

                                <button disabled={res ? false : true} className={`px-5 py-[6px] rounded-sm 
                                hover:shadow-red-500/50 hover:shadow-lg ${res ? 'bg-red-500/50' : 'bg-red-300'} bg-red-500 text-sm
                                 text-white uppercase`}>Place Order</button>
                                
                            </div>
                        

                    </div>

                </div>


                </div>

                    
                      

            </div>

        </section>


      <Footer/>
    </div>
  )
}

export default Shipping
