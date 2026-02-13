import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useState } from "react";
import { HiBars2 } from "react-icons/hi2";
import { IoMdClose } from "react-icons/io";




function Nav() {

    const [isOpen, setIsOpen] = useState(false)

    function handleOpen(){
        setIsOpen(!isOpen)
    }

    useGSAP(()=> {
        const tl = gsap.timeline()
        if(isOpen){
            tl.to(".menu", {
               clipPath: "inset(0% 0% 0% 0% round 0%)"
            })
            .to(".menu .link", {
                opacity: 1,
                stagger: 0.2
            })
        }else {
            tl.to(".menu", {
               clipPath: "inset(0% 0% 100% 0% round 0%)"
            })
            .to(".menu .link", {
                opacity: 0,
            })
        }
    },[isOpen])



    return (
        <header className="relative">
            <nav className="fixed w-full z-50 p-8 flex items-center justify-between">
                <div>ArtDante</div>
                <button onClick={handleOpen}>
                    {!isOpen ? <HiBars2 fontSize={34}/> : <IoMdClose fontSize={34}/>}
                </button>
            </nav>

            <ul className="menu fixed top-0 left-0 bg-neutral-900 w-full h-screen z-40 flex flex-col gap-10 items-center justify-center">
                <li><a className="link" href="#!">Welcome</a></li>
                <li><a className="link" href="#!">About</a></li>
                <li><a className="link" href="#!">Contact</a></li>
            </ul>
        </header>
    )
}

export default Nav
