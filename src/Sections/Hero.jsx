import { PerspectiveCamera, Ring } from '@react-three/drei'
import React, { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { HackerRoom } from '../Components/HackerRoom'
import CanvasLoader from '../Components/CanvasLoader'

import { useMediaQuery } from 'react-responsive'
import { calculateSizes } from '../Constants'
import Target from '../Components/Target.jsx'
import ReactLogo from '../Components/ReactLogo.jsx'
import Cube from '../Components/Cube.jsx'
import Rings from '../Components/Rings.jsx'
import HeroCamera from '../Components/HeroCamera.jsx'
import Button from '../Components/Button.jsx'
const Hero = () => {
    // const controles = useControls('HackerRoom',{
    //     positionX:{
    //         value:2.5,
    //         min:-10,
    //         max:10
    //     },
    //     positionY:{
    //         value:2.5,
    //         min:-10,
    //         max:10
    //     },
    //     positionZ:{
    //         value:2.5,
    //         min:-10,
    //         max:10
    //     },
    //     rotationX:{
    //         value:2.5,
    //         min:-10,
    //         max:10
    //     },
    //     rotationY:{
    //         value:2.5,
    //         min:-10,
    //         max:10
    //     },
    //     rotationZ:{
    //         value:2.5,
    //         min:-10,
    //         max:10
    //     },
    //     scale:{
    //         value:1,
    //         min:0.1,
    //         max:10
    //     }
    // })

    const isMobile = useMediaQuery({ maxWidth: 768 });
    const isSmall = useMediaQuery({ maxWidth: 440 });
    const isTablet = useMediaQuery({ minWidth: 768, maxWidth: 1024 });

    const sizes = calculateSizes(isSmall, isMobile, isTablet);
    return (
        <>
        <section className='min-h-screen border-2 border-blue-500 w-full flex flex-col relative'>

            <div className="w-full mx-auto flex flex-col sm:mt-36 mt-20 c-space gap-3 -translate-y-6">
                <p className="sm:text-xl text-xl font-medium text-white text-center font-generalsans">
                    Hi, I am Sarveshwar Singh<span className="waving-hand">👋</span>
                </p>

                <p className="hero_tag text-gray_gradient">
                    Building Products & Brands
                </p>
            </div>


            <div className='w-full h-full absolute inset-0'>
                {/* <Leva /> */}
                <Canvas className='w-full h-full '>
                    <Suspense fallback={<CanvasLoader />}>

                        <PerspectiveCamera makeDefault position={[0, 0, 20]} />

                        <HeroCamera >
                            <HackerRoom
                                // position={[x.positionX, x.positionY, x.positionZ]} 
                                // rotation={[x.rotationX, x.rotationY, x.rotationZ]} 
                                position={sizes.deskPosition}
                                scale={sizes.deskScale}
                                rotation={[0, -Math.PI, 0]} />
                        </HeroCamera>

                        <group>
                            {/* <Target position={sizes.targetPosition} /> */}
                            {/* <Target position={sizes.targetPosition}/> */}
                            <ReactLogo position={sizes.reactLogoPosition} />
                            <Cube position={sizes.cubePosition} />

                            <Rings position={sizes.ringPosition} />
                        </group>

                        <ambientLight intensity={1} />
                        <directionalLight position={[10, 10, 10]} />
                    </Suspense>
                </Canvas>
            </div>

           

        </section>
         <div className='absolute bottom-7 left-0 right-0 w-full z-20 c-space'>
                <a href="#contact" className='w-fit' >
                    <Button name="Let's Work Together" isBeam containerClass="sm:w-fit w-full sm:min-w96" />  
                </a>
            </div>
        </>
    )
}

export default Hero