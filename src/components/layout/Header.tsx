"use client";

import Link from "next/link";
import {useLocale} from "next-intl";
import LanguageSwitcher from "./LanguageSwitcher";


export default function Header(){

const locale = useLocale();


const navigation = [

{
name:
locale==="zh"
?"首页"
:"Home",
href:`/${locale}`
},

{
name:
locale==="zh"
?"制造能力"
:"Capabilities",
href:`/${locale}/capabilities`
},

{
name:
locale==="zh"
?"案例"
:"Case Studies",
href:`/${locale}/case-studies`
},

{
name:
locale==="zh"
?"质量控制"
:"Quality",
href:`/${locale}/quality-control`
},

{
name:
locale==="zh"
?"博客"
:"Blog",
href:`/${locale}/blog`
},

];


return (

<header className="site-header">


<div className="header-container">


<Link
href={`/${locale}`}
className="logo"
>

JUMOIM

</Link>



<nav className="main-nav">


{
navigation.map((item)=>(

<Link

key={item.href}

href={item.href}

>

{item.name}

</Link>

))
}



<Link

href={`/${locale}/rfq`}

className="contact-btn"

>

{
locale==="zh"
?
"联系我们"
:
"Contact Us"
}

</Link>



<LanguageSwitcher/>


</nav>



</div>


</header>

);

}