import Image from 'next/future/image'
import Layout from '../components/layout'
import Stepper from '../components/stepper';

const steps = [
  "Inicio",
  "Datos",
  "Confirmación",
  "Pago",
  "Finalizar",
];

export default function Home() {
  return (
    <>
      <Layout titulo={'Inicio'} description={'exportaciones, importaciones, barcos, contenedores, mexico, estados unidos, mx, usa'}>
          <main className='animate__animated animate__fadeIn'>
                <Image src='/img/bannerPrincipal.jpg' width={ 2500 }  height={ 550 } alt="valtaritrade" className=' mx-auto max-h-[550px] ' />
                  
                <div className='flex opacity-80 bg-white absolute md:top-[5%] top-0 md:w-1/2 text-white p-4'>
                  <div className='md:w-1/5'>
                      <Image src='/img/valtari.png' width={ 650 }  height={ 470 } alt="valtaritrade" className=' mx-auto max-h-[470px] ' />
                  </div>
                  <div className='md:w-4/5 text-gray-800'>
                    <h1 className=' font-semibold md:text-4xl text-2xl'> Connecting Businesses Between the United States and Mexico </h1>
                    <div className='font-light md:text-2xl text-lg mt-5'> 
                      <a className=' font-semibold w-full'>Reliable, efficient, and secure international trade services. </a>
                      We help businesses import and export products across the U.S.–Mexico border while managing every step of the logistics and customs process.
                    </div>
                  </div>
                </div>

                <div className='bg-slate-600 px-10 py-20 text-white text-3xl justify-center'>
                    <p className=' text-center md:text-5xl sm:text-2xl'>About Us</p>
                    <p className='mt-10 font-light md:text-4xl sm:text-xl'>
                        We are a company specializing in international trade and cross-border logistics between the United States and Mexico.
                        Our mission is to simplify the import and export process, allowing businesses to focus on growth while we handle customs compliance, transportation, documentation, and supply chain coordination.
                    </p>
                </div>

                <div className=' text-center my-20'>
                  <h1 className=' md:text-5xl text-2xl font-light'> International Logistics </h1>
                  <h2 className=' md:text-3xl text-xl font-light'> Comprehensive logistics solutions tailored to your business. </h2>
                  <Stepper  />
                </div>

                <h1 className=' font-semibold md:text-5xl mt-20 text-center' >Our Services</h1>
                <div className='md:flex text-center m-20'>
                      <div className='md:w-1/2'>
                              <h1 className=' md:text-5xl text-2xl font-light'> Import Services </h1>
                              <h2 className=' font-light md:text-2xl text-xl'>We manage the complete process of importing products from the United States into Mexico.</h2>
                              <div className='flex p-3'><div className='md:w-1/4 md:flex md:justify-end'><i class="fa-regular fa-circle-check p-2 mr-5"></i></div><div className='text-left md:text-3xl text-2xl'>Supplier Coordination</div></div>
                              <div className='flex p-3'><div className='md:w-1/4 md:flex md:justify-end'><i class="fa-regular fa-circle-check p-2 mr-5"></i></div><div className='text-left md:text-3xl text-2xl'>Cargo Consolidation</div></div>
                              <div className='flex p-3'><div className='md:w-1/4 md:flex md:justify-end'><i class="fa-regular fa-circle-check p-2 mr-5"></i></div><div className='text-left md:text-3xl text-2xl'>Customs Clearance</div></div>
                              <div className='flex p-3'><div className='md:w-1/4 md:flex md:justify-end'><i class="fa-regular fa-circle-check p-2 mr-5"></i></div><div className='text-left md:text-3xl text-2xl'>Freight Transportation</div></div>
                              <div className='flex p-3'><div className='md:w-1/4 md:flex md:justify-end'><i class="fa-regular fa-circle-check p-2 mr-5"></i></div><div className='text-left md:text-3xl text-2xl'>Warehousing & Distribution</div></div>
                      </div>
                       <div className='md:w-1/2'>
                              <h1 className=' md:text-5xl text-2xl font-light'> Export Services </h1>
                              <h2 className=' font-light md:text-2xl text-xl'>Expand your business into international markets with our export solutions.</h2>
                              <div className='flex p-3'><div className='md:w-1/4 md:flex md:justify-end'><i class="fa-regular fa-circle-check p-2 mr-5"></i></div><div className='text-left md:text-3xl text-2xl'>Export Documentation</div></div>
                              <div className='flex p-3'><div className='md:w-1/4 md:flex md:justify-end'><i class="fa-regular fa-circle-check p-2 mr-5"></i></div><div className='text-left md:text-3xl text-2xl'>Customs Procedures</div></div>
                              <div className='flex p-3'><div className='md:w-1/4 md:flex md:justify-end'><i class="fa-regular fa-circle-check p-2 mr-5"></i></div><div className='text-left md:text-3xl text-2xl'>International Shipping</div></div>
                              <div className='flex p-3'><div className='md:w-1/4 md:flex md:justify-end'><i class="fa-regular fa-circle-check p-2 mr-5"></i></div><div className='text-left md:text-3xl text-2xl'>Freight Coordination</div></div>
                              <div className='flex p-3'><div className='md:w-1/4 md:flex md:justify-end'><i class="fa-regular fa-circle-check p-2 mr-5"></i></div><div className='text-left md:text-3xl text-2xl'>Delivery Tracking</div></div>
                      </div>
                </div>

                <div className=' bg-blue-300 md:p-20 p-5 '>
                                         <h1 className=' font-semibold md:text-5xl  text-center' >Our Coverage</h1>
                                         <h2 className=' md:text-4xl text-xl font-light'> We provide cross-border logistics services throughout:</h2>
                                         <div className='md:flex md:items-center md:justify-between md:mt-20 mt-10'> 
                                                <div className='md:1/3 mx-auto flex'>
                                                  <Image src= {`/img/icono-mx.jpg`} width={ 50 }  height={ 25 } alt="valtaritrade" className=' mx-auto relative md:top-1/4 md:min-h-[75px] md:min-w-[100px] ' />
                                                </div>
                                                 <div className='md:1/3 mx-auto flex items-center justify-center p-10 md:p-0'>
                                                      <i class="fa-sharp fa-solid fa-right-left md:text-8xl"></i>
                                                </div>
                                                 <div className='md:1/3 mx-auto flex'>
                                                  <Image src= {`/img/icono-usa.jpg`} width={ 50 }  height={ 25 } alt="valtaritrade" className=' mx-auto relative md:top-1/4 md:min-h-[75px] md:min-w-[100px] ' />
                                                </div>
                                         </div>
                                         <h2 className=' text-center mt-10 '>Supporting major border crossings, ports, distribution centers, and industrial hubs.</h2>

                                         
                </div>

                <div className=' h-[100px] bg-slate-600 text-white text-center p-50 '>
                                PIE DE PAGINA
                </div>

          </main>
      </Layout>
    </>
  )
}
