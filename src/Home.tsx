

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import Uploader from "./Uploader"
import { Separator } from "@/components/ui/separator"
// import { Loader2 } from "lucide-react";
import {EllipsisVertical} from "lucide-react"
import {BrainCircuit} from "lucide-react"
import {Activity} from "lucide-react"
import {User} from "lucide-react"
import {Brain} from "lucide-react"
import { useState , useCallback } from "react"
import { Card,  CardHeader, CardTitle } from '@/components/ui/Card';

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"


import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"


import SidebarProjects from "./Sidebar"

function Home() {
  // const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [showMissingImageAlert, setShowMissingImageAlert] = useState(false);
  const [openSidebar , setOpensidebar] = useState(false);
  const [isProcessing , setIsProcessing] = useState(false)
  const [imagePreview, setImagePreview] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);




  const simulateAnalysis = useCallback(async () => {
      if (!imagePreview) {
           setShowMissingImageAlert(true); 
        return;
       }
      setIsAnalyzing(true);
      setProgress(0);
      setIsProcessing(true); 
       
        // Simulate progress from 0 to 100
        for (let i = 0; i <= 100; i += 2) {
          await new Promise(resolve => setTimeout(resolve, 80));
          setProgress(i);
        }

        // Complete analysis
        setTimeout(() => {
          setIsAnalyzing(false);
          setIsProcessing(false);
          setImagePreview('')
        }, 500);
  }, [imagePreview]);


const handleOpenSidebar = ()=> {
  setOpensidebar(!openSidebar)
}



  return (
   <SidebarProvider defaultOpen={false} open={openSidebar}>
    <SidebarProjects/>
    <div className={`relative flex w-full min-h-svh flex-col items-center ${isProcessing ?"justify-start" :"justify-end"} gap-y-8 p-12 `}>
      <div className="w-full flex items-center justify-between absolute px-8 top-0 left-0  h-24"> 
        <div className="flex  justify-center items-center gap-x-2">
           <SidebarTrigger className="hidden"/>
               <span onClick={handleOpenSidebar}  className="cursor-pointer p-2 rounded-lg hover:bg-slate-50 " >
                  <Brain className="cursor-pointer" />
               </span>
        </div>

        <div className="flex  justify-center items-center gap-x-2">

       

    
          {/* drop dowm menu */}
            <DropdownMenu  >
                  <DropdownMenuTrigger asChild>
                    <span  className="cursor-pointer p-2 rounded-lg hover:bg-slate-50 " >
                      <User/>
                    </span>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end">
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuGroup>
                      <DropdownMenuItem>
                        Profile
                        <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
                      </DropdownMenuItem>

                      <DropdownMenuItem>
                        Settings
                        <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
                      </DropdownMenuItem>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuGroup>
                      <DropdownMenuItem>Team</DropdownMenuItem>
                      <DropdownMenuSub>
                        
                        <DropdownMenuPortal>
                          <DropdownMenuSubContent>
                            <DropdownMenuItem>Email</DropdownMenuItem>
                            <DropdownMenuItem>Message</DropdownMenuItem>
                            <DropdownMenuSeparator />
                          
                          </DropdownMenuSubContent>
                        </DropdownMenuPortal>
                      </DropdownMenuSub>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>GitHub</DropdownMenuItem>
                    <DropdownMenuItem>Support</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-red-600">
                      Log out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>


          {/* end drop dowm menu */}
   
          <Separator orientation="vertical" />
        
          <span  className="cursor-pointer p-2 rounded-lg hover:bg-slate-50 " >
               <EllipsisVertical className="cursor-pointer" />
          </span>


    
        </div>
       </div> 
      {!isProcessing && <Uploader isOpenSidbar={openSidebar} onPreviewUrlChange={setImagePreview}/>}

      {!isProcessing ?   
          <Button  onClick={simulateAnalysis} className={`  ${openSidebar ? "w-[calc(50%+8rem)]" : "w-1/2"} h-12 font-bold text-xl cursor-pointer`}>
              Start Diagnosis
              <Activity size={24} />
          </Button> 
      : "" }

          <AlertDialog open={showMissingImageAlert} onOpenChange={setShowMissingImageAlert}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>No Image Selected !</AlertDialogTitle>
              <AlertDialogDescription>
                  Please upload a brain scan image before starting diagnosis.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
  
       
    {!isProcessing ? 
      <div className="flex items-center justify-center gap-x-2">
        {/* <TriangleAlert className="text-muted-foreground" size={20} /> */}
        <p className="text-muted-foreground">This tool is for educational and research purposes only. Always consult with qualified healthcare professionals for medical decisions.</p>
      </div> : ""}



      {/* progress */}
      {isAnalyzing && (
          <Card className="shadow-none border-none w-1/2">
            <CardHeader>
              <CardTitle className="text-center text-xl mb-6">
                 Analyzing...
                 {/* <Loader2 className="animate-spin" size={24} /> */}
              </CardTitle>




            {/* 1111 */}
            {imagePreview && (
                <div className="relative mx-auto mb-6 max-w-md overflow-hidden rounded-lg shadow-2xl">
                  
               
                    <img 
                      src={imagePreview} 
                      alt="Aanalyzing..." 
                      className="w-full h-auto object-cover rounded-lg"
                    />
                 
                  
                
                  <div 
                    className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-400/80 to-transparent shadow-[0_0_20px_rgba(59,130,246,0.8)]"
                    style={{
                      top: `${(progress / 100) * 100}%`,
                      transition: 'top 0.3s ease-out',
                      boxShadow: '0 0 20px rgba(59, 130, 246, 0.8), 0 0 40px rgba(59, 130, 246, 0.4)',
                    }}
                  />
                  
                
                  <div 
                    className="absolute left-0 right-0 h-8 bg-gradient-to-b from-blue-400/20 via-blue-400/10 to-transparent"
                    style={{
                      top: `${(progress / 100) * 100}%`,
                      transform: 'translateY(-50%)',
                      transition: 'top 0.3s ease-out',
                    }}
                  />
                  
               
                  <div className="absolute inset-0 opacity-20" style={{
                    backgroundImage: `
                      linear-gradient(0deg, rgba(59, 130, 246, 0.2) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(59, 130, 246, 0.2) 1px, transparent 1px)
                    `,
                    backgroundSize: '20px 20px',
                    animation: 'pulse 2s infinite',
                  }} />
                  
                
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400/10 via-transparent to-blue-400/10 animate-pulse" />
                </div>
              )}


              {/* 33333 */}
              
              
              <div className="relative w-full bg-muted/50 rounded-full h-3 overflow-hidden shadow-inner">
                <div 
                  className="h-full bg-black transition-all duration-300 ease-out rounded-full relative overflow-hidden"
                  style={{ width: `${progress}%` }}
                >
                
                  <div 
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 animate-pulse"
                    style={{
                      animation: 'shimmer 2s infinite linear',
                      transform: 'translateX(-100%) skewX(-12deg)',
                    }}
                  />
                  
                
                  <div className="absolute inset-0 flex items-center justify-end pr-2">
                    <div className="flex gap-1">
                      <div className="w-1 h-1 bg-white rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                      <div className="w-1 h-1 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                      <div className="w-1 h-1 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                    </div>
                  </div>
                </div>
                
      
              </div>
              
            
              <div className="text-center mt-4">
                <span className="text-3xl font-bold text-black tabular-nums">
                  {progress}%
                </span>
              </div>
            </CardHeader>
          </Card>
        )}


      {/* end progress */}
     
    </div>
     
    </SidebarProvider>
  )
}

export default Home