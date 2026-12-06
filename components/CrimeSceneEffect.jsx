import React from 'react'
import TextLoop from "@/components/ui/TextLoop";


const CrimeSceneEffect = () => {
  return (
  
  <>
  <div>

<TextLoop
 text="Future-Proof SEO-Ready Immersive "
 shape="line"
 speed={85}
 direction="forward"
 separator="✦"
 curviness={144}
 fontSize={30}
 fontWeight={600}
 letterSpacing={15}
 uppercase
 color="#ffffff"
 ribbon
 ribbonColor="#c92020"
 ribbonWidth={70}
 pauseOnHover={false}
 className='-rotate-4 z-100
 '
/>
<div className="relative bottom-23 backRope bg-red-300 h-15 w-full z-10 rotate-4"></div>
 </div>
  </>
  );
};


export default CrimeSceneEffect
