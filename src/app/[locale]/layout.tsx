import {NextIntlClientProvider} from "next-intl";
import {notFound} from "next/navigation";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";


const locales = [
  "en",
  "zh"
];



export async function generateStaticParams(){

return locales.map((locale)=>({
locale
}));

}



export async function generateMetadata({
params
}:{
params:{
locale:string
}
}){


const isZh = params.locale === "zh";



return {


title:

isZh

?

"JUMOIM 精密模具与先进制造解决方案"

:

"JUMOIM | Precision Mold & Advanced Manufacturing Solutions",



description:

isZh

?

"JUMOIM 提供精密注塑模具、金属冲压模具、CNC精密加工及先进制造解决方案，服务全球工业客户。"

:

"JUMOIM provides precision injection molds, metal tooling, CNC machining and advanced manufacturing solutions for global industrial customers.",



keywords:

isZh

?

[
"精密模具",
"注塑模具",
"金属模具",
"CNC加工",
"先进制造"
]

:

[
"precision mold",
"injection mold",
"metal tooling",
"CNC machining",
"advanced manufacturing"
],



openGraph:{


title:

isZh

?

"JUMOIM 精密制造"

:

"JUMOIM Precision Manufacturing",



description:

isZh

?

"Precision mold and advanced manufacturing solutions."

:

"Precision mold and advanced manufacturing solutions.",



type:"website"



},



robots:{


index:true,

follow:true


}



};


}





export default async function LocaleLayout({

children,

params

}:{

children:React.ReactNode;

params:{
locale:string
}

}){


if(!locales.includes(params.locale)){

notFound();

}



return (

<html lang={params.locale}>


<body>


<NextIntlClientProvider>


<Header/>


{children}


<Footer/>


</NextIntlClientProvider>


</body>


</html>

);


}