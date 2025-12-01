import TrueFocus from './TrueFocus';
import { Infinity } from 'lucide-react';
const Etefamily = () => {
    return (

        < div className=" h-32 font-mono text-gray-200 text-2xl flex mt-2 justify-center " > <div className="flex flex-col items-center mt-2">
            <TrueFocus

                sentence="24 ETE"

                manualMode={false}

                blurAmount={5}

                borderColor="deeppink"

                animationDuration={1.5}

                pauseBetweenAnimations={1}

            /><span className="text-xl mt-2 flex">Timespan : 2012 - <Infinity className='my-0.5 mx-2' /> </span></div></div >
    )
}
export default Etefamily
