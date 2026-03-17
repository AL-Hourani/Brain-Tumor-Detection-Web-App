


import { Button } from "./components/ui/button"
import { Link } from "react-router-dom"
// import Image from "./Image"
// import MainImg from '../public/brand.png'
import {ArrowRight} from "lucide-react"
import {BrainCircuit} from "lucide-react"

const Start = () => {
  return (
    <div className="flex items-center justify-center flex-col gap-12 h-svh ">
        <BrainCircuit size={144} />
        {/* <Image URL={MainImg} style ="w-48 h-48"/> */}
        <h1 className="text-5xl font-bold  ">AI Medical Diagnosis System</h1>
        <p className="text-muted-foreground max-w-4xl text-center">
            Detect brain diseases from MRI images using deep learning. Our AI model uses CNNs to help identify brain tumors and other conditions. This tool is for educational and research use only.
        </p>
        <Link to="/login">
          <Button className="cursor-pointer w-48 h-12 text-xl">Start Now<ArrowRight size={44} className="" /></Button>
        </Link>
    </div>
  )
}

export default Start