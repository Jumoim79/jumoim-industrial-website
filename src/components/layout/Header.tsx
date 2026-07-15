"use client";


import Link from "next/link";
import Image from "next/image";
import {useState} from "react";



const languages=[

{
code:"en",
name:"English"
},

{
code:"zh",
name:"中文"
},

{
code:"de",
name:"Deutsch"
},

{
code:"fr",
name:"Français"
},

{
code:"ja",
name:"日本語"
},

{
code:"ko",
name:"한국어"
},

{
code:"es",
name:"Español"
},

{
code:"it",
name:"Italiano"
}

];



export default function Header({

locale

}:{

locale:string

}){


const [open,setOpen]=useState(false);


const nav=[


{
name:locale==="zh"?"首页":"Home",
url:`/${locale}`
},


{
name:locale==="zh"?"能力":"Capabilities",
url:`/${locale}/capabilities`
},


{
name:locale==="zh"?"案例":"Case Studies",
url:`/${locale}/case-studies`
},


{
name:locale==="zh"?"质量":"Quality",
url:`/${locale}/quality-control`
},


{
name:locale==="zh"?"关于我们":"About",
url:`/${locale}/about`
},


{
name:locale==="zh"?"资讯":"Blog",
url:`/${locale}/blog`
}

];



return(

<header className="header">


<div className="header-container">



<Link
href={`/${locale}`}
className="logo"
>


<Image

src="/logo.svg"

width={180}

height={50}

alt="JUMOIM"

priority

/>

</Link>




<button

className="mobile-menu"

onClick={()=>setOpen(!open)}

>

☰

</button>





<nav className={open?"mobile-open":""}>


{

nav.map(item=>(

<Link

key={item.url}

href={item.url}

onClick={()=>setOpen(false)}

>

{item.name}

</Link>

))

}


</nav>





<div className="header-right">



<div className="language-dropdown">


<select

defaultValue={locale}

onChange={(e)=>{

window.location.href="/"+e.target.value

}}

>


{

languages.map(lang=>(

<option

key={lang.code}

value={lang.code}

>

{lang.name}

</option>

))

}


</select>


</div>




<Link

href={`/${locale}/rfq`}

className="rfq-btn"

>

RFQ

</Link>



</div>



</div>


</header>


)

}