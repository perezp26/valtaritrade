import Image from 'next/future/image'

const steps = [
  "Transportation",
  "Ocean Freight",
  "Air Freight",
  "Warehousing",
  "Last-Mile",
];

const iconos = [
  "ico_terrestre",
  "ico_maritimo",
  "ico_aereo",
  "ico_almacen",
  "ico_distribucion",
];

const Stepper = ({ currentStep = 1 }) => {

  return (
    <div className="flex md:flex-row flex-col mt-10 items-center justify-center">

        {
            steps.map( (x,i) => (
                    <div className="w-1/5 flex items-center justify-center md:mt-0 mt-5" key={ steps[i] }> 
                            <div className='text-center'>
                                <div className=" rounded-full py-10 w-[75px] md:m-4 md:rounded-full md:w-40 md:h-40 md:py-0  bg-slate-400">
                                    <Image src= {`/img/${iconos[i]}.jpg`} width={ 25 }  height={ 25 } alt="valtaritrade" className=' mx-auto relative md:top-1/4 md:min-h-[50px] md:min-w-[50px] ' />
                                </div>
                                <h2 className=' md:text-2xl text-xl'>{ steps[i] }</h2>
                            </div>
                    </div>
            ) )
        }
       
    </div>
    
  );
}


export default Stepper